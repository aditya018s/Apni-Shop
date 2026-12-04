const CACHE_PREFIX = "apnishop_cache_v1_";
const CACHE_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours stale-while-revalidate window

export const CACHEABLE_COLLECTION_SLICES = {
  product: "ProductStateData",
  maincategory: "MaincategoryStateData",
  subcategory: "SubcategoryStateData",
  brand: "BrandStateData",
  setting: "SettingStateData",
  faq: "FaqStateData",
  features: "FeaturesStateData",
  testimonial: "TestimonialStateData",
};

function inferFromName(name, pairs) {
  const lower = String(name || "").toLowerCase();
  for (const [needle, label] of pairs) {
    if (lower.includes(needle)) return label;
  }
  return "";
}

export function normalizeProduct(p) {
  if (!p) return p;
  const maincategory =
    p.subCategory?.mainCategory?.name ||
    p.maincategory ||
    inferFromName(p.name, [
      ["female", "Female"],
      ["women", "Female"],
      ["kids", "Kids"],
      ["kid", "Kids"],
      ["male", "Male"],
      ["men", "Male"],
      ["electronic", "Electronics"],
      ["gym", "Gym Equipments"],
      ["furniture", "Furniture"],
    ]);
  const subcategory =
    p.subCategory?.name ||
    p.subcategory ||
    inferFromName(p.name, [
      ["jeans", "Jeans"],
      ["tshirt", "Tshirt"],
      ["t-shirt", "Tshirt"],
      ["shirt", "Shirt"],
      ["trouser", "Trousers"],
      ["jacket", "Jacket"],
    ]);
  const brand =
    p.brand?.name ||
    (typeof p.brand === "string" ? p.brand : "") ||
    inferFromName(p.name, [
      ["tommy hilfiger", "Tommy Hilfiger"],
      ["adidas", "Adidas"],
      ["mufti", "Mufti"],
      ["cobb", "Cobb"],
      ["nike", "Nike"],
      ["puma", "Puma"],
      ["levis", "Levis"],
    ]);

  return {
    ...p,
    brand,
    subcategory,
    maincategory,
  };
}

export function readCollectionCache(collection, ignoreExpiry = false) {
  if (!CACHEABLE_COLLECTION_SLICES[collection]) return null;
  try {
    const raw = localStorage.getItem(`${CACHE_PREFIX}${collection}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.data)) return null;
    if (!ignoreExpiry && Date.now() - (parsed.ts || 0) > CACHE_TTL_MS) {
      return null;
    }
    return parsed.data;
  } catch {
    return null;
  }
}

export function writeCollectionCache(collection, data) {
  if (!CACHEABLE_COLLECTION_SLICES[collection] || !Array.isArray(data)) return;
  try {
    localStorage.setItem(
      `${CACHE_PREFIX}${collection}`,
      JSON.stringify({ ts: Date.now(), data })
    );
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function invalidateCollectionCache(collection) {
  if (!CACHEABLE_COLLECTION_SLICES[collection]) return;
  try {
    localStorage.removeItem(`${CACHE_PREFIX}${collection}`);
  } catch {
    // Ignore storage errors
  }
}

export function loadCachedStoreState() {
  const preloaded = {};
  for (const [collection, sliceKey] of Object.entries(CACHEABLE_COLLECTION_SLICES)) {
    const cached = readCollectionCache(collection);
    if (cached && cached.length > 0) {
      preloaded[sliceKey] =
        collection === "product" ? cached.map(normalizeProduct) : cached;
    }
  }
  return preloaded;
}
