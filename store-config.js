// AtlasMetric Centralized Checkout & Lead-Magnet Funnel Configuration
// Swap the placeholder URLs below with your live Gumroad / Lemon Squeezy / Cloudflare links in 30 seconds.
window.ATLASMETRIC_STORE = {
  FREE_LEAD_MAGNET_URL: "https://5454737770936.gumroad.com/l/ojfwm",
  STARTER_9_URL:        "https://5454737770936.gumroad.com/l/quoqjn",
  GUMROAD_PRO_29_URL:   "https://5454737770936.gumroad.com/l/yvsafr",
  LEMONSQUEEZY_PRO_URL: "https://atlasmetric.lemonsqueezy.com/checkout/buy/atlasmetric-cfo-pro",
  COMMERCIAL_59_URL:    "https://5454737770936.gumroad.com/l/dykpbq",
  VECTOR_19_URL:        "https://5454737770936.gumroad.com/l/zurveb"
};

document.addEventListener("DOMContentLoaded", () => {
  const cfg = window.ATLASMETRIC_STORE;
  const map = {
    "free-magnet": cfg.FREE_LEAD_MAGNET_URL,
    "starter-9": cfg.STARTER_9_URL,
    "gumroad-pro": cfg.GUMROAD_PRO_29_URL,
    "lemonsqueezy-pro": cfg.LEMONSQUEEZY_PRO_URL,
    "commercial-59": cfg.COMMERCIAL_59_URL,
    "vector-19": cfg.VECTOR_19_URL
  };
  document.querySelectorAll("[data-store-link]").forEach((el) => {
    const k = el.getAttribute("data-store-link");
    if (map[k]) {
      el.setAttribute("href", map[k]);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    }
  });
});
