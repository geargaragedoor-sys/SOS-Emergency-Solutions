/* SOS Emergency Solutions — site settings.
   Everything that earns money or measures visitors is OFF here, and stays off until
   Christopher approves it. Turning a setting on does not change the free guide:
   every checklist, form, calculator and safety page stays free.
   After editing this file, run `node tools/build.mjs` (it updates the security policy,
   guide pages, sitemap and privacy page), then `node tools/qa/run-all.mjs`. */
window.SOS_CONFIG = {
  // Public address of the website. Change it if a custom domain is connected later.
  siteUrl: "https://geargaragedoor-sys.github.io/SOS-Emergency-Solutions/",

  // Shown on the privacy page and required by both app stores. Empty = not shown.
  contactEmail: "sosprepguide@gmail.com",

  // Visitor statistics. "none" loads nothing.
  // "cloudflare" = Cloudflare Web Analytics (free, no cookies). Needs the site token from the Cloudflare dashboard.
  // Visitors who send Do Not Track or Global Privacy Control are never counted.
  analytics: {
    provider: "none",
    cloudflareToken: ""
  },

  // Shopping links. When enabled, search links get the store's affiliate code,
  // are marked rel="sponsored", and the disclosure text is shown next to them.
  // Products held for safety review never get links, affiliate or not.
  affiliate: {
    enabled: false,
    amazonTag: "",            // Amazon Associates tracking ID, e.g. "sosprep-20"
    walmartTemplate: "",      // Walmart (Impact) link template with {url}, e.g. "https://goto.walmart.com/c/ID/ADID/CAMPAIGN?u={url}"
    disclosure: "As an Amazon Associate and affiliate partner, SOS Emergency Solutions may earn from qualifying purchases at no extra cost to you. We list items for safety and usefulness, not commission."
  },

  // Optional paid extras for the future. All false = nothing is shown or locked.
  // The free core (all guides, checklists, calculator, contacts, medical form, inventory, printing, offline) is never gated.
  features: {
    premium: false
  },

  // Institutional licence (school, senior community, employer, property manager).
  // null = none. Example: { name: "Example University Housing", contact: "Call your RA or 555-0100" }
  institution: null
};
