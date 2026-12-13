/**
 * BazaarGo Read-Only Edge/CDN Catalog Cache Endpoint
 * Serves public active categories, stores, catalog items, and promo coupons
 * with Vercel CDN caching (`s-maxage=60, stale-while-revalidate=300`) so
 * high-concurrency browsing hits Vercel CDN instead of Supabase Postgres.
 */

const ALLOWED_RESOURCES = new Set(["bundle", "categories", "shops", "items", "coupons"]);
const CATEGORY_RE = /^[a-z0-9_-]{1,40}$/i;
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const SHOP_SELECT_WITH_MODE =
  "id,name,description,category_keys,owner_name,owner_phone,address,lat,lng,service_radius_km,opening_hours,logo_url,cover_url,min_order_value,delivery_fee,prep_time_mins,rating,rating_count,status,is_busy,holiday_dates,supports_pickup,delivery_mode";
const SHOP_SELECT_LEGACY =
  "id,name,description,category_keys,owner_name,owner_phone,address,lat,lng,service_radius_km,opening_hours,logo_url,cover_url,min_order_value,delivery_fee,prep_time_mins,rating,rating_count,status,is_busy,holiday_dates,supports_pickup";
const ITEM_SELECT =
  "id,shop_id,category_key,item_type,name,description,image_url,brand,price,mrp,unit,stock,is_available,is_active,is_veg,variants,add_ons,tags,attributes";
const COUPON_SELECT =
  "code,type,value,min_order,max_discount,shop_id,category_key,first_order_only,starts_at,ends_at,usage_limit,used_count,is_active";

function jsonResponse(body, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "X-Content-Type-Options": "nosniff",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      ...extraHeaders,
    },
  });
}

function cacheHeaders() {
  return {
    "Cache-Control": "public, max-age=15, s-maxage=60, stale-while-revalidate=300",
    "CDN-Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
  };
}

function parseIntClamped(raw, fallback, minVal, maxVal) {
  if (raw === null || raw === "") return fallback;
  const parsed = Number.parseInt(raw, 10);
  if (!Number.isFinite(parsed)) return fallback;
  return Math.max(minVal, Math.min(maxVal, parsed));
}

async function fetchSupabaseRest(baseUrl, anonKey, pathWithQuery) {
  const res = await fetch(`${baseUrl}/rest/v1/${pathWithQuery}`, {
    method: "GET",
    headers: {
      apikey: anonKey,
      Authorization: `Bearer ${anonKey}`,
      Accept: "application/json",
    },
    signal: AbortSignal.timeout(10000),
  });
  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    const err = new Error(`Supabase REST ${res.status}: ${errText.slice(0, 180)}`);
    err.status = res.status;
    err.body = errText;
    throw err;
  }
  return res.json();
}

async function fetchActiveShops(baseUrl, anonKey, category, limit) {
  const catFilter = category ? `&category_keys=cs.${encodeURIComponent(`{${category}}`)}` : "";
  const buildPath = (cols) =>
    `shops?select=${cols}&status=eq.active${catFilter}&order=rating.desc&limit=${limit}`;
  try {
    return await fetchSupabaseRest(baseUrl, anonKey, buildPath(SHOP_SELECT_WITH_MODE));
  } catch (err) {
    if (String(err.body || err.message || "").includes("delivery_mode")) {
      return await fetchSupabaseRest(baseUrl, anonKey, buildPath(SHOP_SELECT_LEGACY));
    }
    throw err;
  }
}

function fetchCategories(baseUrl, anonKey) {
  return fetchSupabaseRest(
    baseUrl,
    anonKey,
    "categories?select=key,name,icon_url,sort_order,is_active&is_active=eq.true&order=sort_order.asc"
  );
}

function fetchItems(baseUrl, anonKey, category, shopId, offset, limit) {
  const filters = ["is_active=eq.true"];
  if (category) filters.push(`category_key=eq.${encodeURIComponent(category)}`);
  if (shopId) filters.push(`shop_id=eq.${encodeURIComponent(shopId)}`);
  return fetchSupabaseRest(
    baseUrl,
    anonKey,
    `items?select=${ITEM_SELECT}&${filters.join("&")}&order=name.asc&offset=${offset}&limit=${limit}`
  );
}

async function fetchCoupons(baseUrl, anonKey) {
  try {
    return await fetchSupabaseRest(
      baseUrl,
      anonKey,
      `coupons?select=${COUPON_SELECT}&is_active=eq.true&limit=30`
    );
  } catch (err) {
    if (err && (err.status === 401 || err.status === 403)) {
      return [];
    }
    throw err;
  }
}

export async function OPTIONS() {
  return new Response(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Cache-Control": "public, max-age=86400",
    },
  });
}

export async function GET(request) {
  const supabaseUrl = (process.env.SUPABASE_URL || "").trim().replace(/\/+$/, "");
  const supabaseAnonKey = (process.env.SUPABASE_ANON_KEY || "").trim();
  if (!supabaseUrl.startsWith("https://") || !supabaseAnonKey) {
    return jsonResponse(
      { error: "Catalog cache backend is not configured." },
      503,
      { "Cache-Control": "no-store" }
    );
  }

  const url = new URL(request.url);
  const resource = (url.searchParams.get("resource") || "bundle").trim().toLowerCase();
  if (!ALLOWED_RESOURCES.has(resource)) {
    return jsonResponse(
      { error: "Invalid resource parameter." },
      400,
      { "Cache-Control": "no-store" }
    );
  }

  const rawCategory = (url.searchParams.get("category") || "").trim();
  const category = rawCategory ? rawCategory.toLowerCase() : null;
  if (category && !CATEGORY_RE.test(category)) {
    return jsonResponse({ error: "Invalid category parameter." }, 400, { "Cache-Control": "no-store" });
  }

  const rawShopId = (url.searchParams.get("shop_id") || "").trim();
  const shopId = rawShopId || null;
  if (shopId && !UUID_RE.test(shopId)) {
    return jsonResponse({ error: "Invalid shop_id parameter." }, 400, { "Cache-Control": "no-store" });
  }

  const offset = parseIntClamped(url.searchParams.get("offset"), 0, 0, 2000);
  const limit = parseIntClamped(url.searchParams.get("limit"), 80, 1, 150);

  try {
    if (resource === "categories") {
      const categories = await fetchCategories(supabaseUrl, supabaseAnonKey);
      return jsonResponse(categories, 200, cacheHeaders());
    }
    if (resource === "shops") {
      const shops = await fetchActiveShops(supabaseUrl, supabaseAnonKey, category, Math.min(limit, 100));
      return jsonResponse(shops, 200, cacheHeaders());
    }
    if (resource === "items") {
      const items = await fetchItems(supabaseUrl, supabaseAnonKey, category, shopId, offset, limit);
      return jsonResponse(items, 200, cacheHeaders());
    }
    if (resource === "coupons") {
      const coupons = await fetchCoupons(supabaseUrl, supabaseAnonKey);
      return jsonResponse(coupons, 200, cacheHeaders());
    }

    const [categories, shops, items, coupons] = await Promise.all([
      fetchCategories(supabaseUrl, supabaseAnonKey),
      fetchActiveShops(supabaseUrl, supabaseAnonKey, category, 50),
      fetchItems(supabaseUrl, supabaseAnonKey, category, shopId, offset, limit),
      fetchCoupons(supabaseUrl, supabaseAnonKey),
    ]);

    return jsonResponse(
      {
        categories,
        shops,
        items,
        coupons,
        cached_at: new Date().toISOString(),
      },
      200,
      cacheHeaders()
    );
  } catch (err) {
    return jsonResponse(
      { error: "Unable to refresh catalog cache right now." },
      502,
      { "Cache-Control": "no-store" }
    );
  }
}
