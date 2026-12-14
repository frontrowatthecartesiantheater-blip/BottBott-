// ============================================================================
// CLIENT CONFIG — the one file to fill in per client.
// ============================================================================
// Every code-consumed, client-specific value lives here. Secrets do NOT
// (those go in .env). The static voice profile does NOT (that goes in
// docs/tov-profile-bottbott.md, loaded by lib/generation/prompts.js).
//
// Replace every {{PLACEHOLDER}} below with the client's real value. The
// system runs as-is for a mock demo with the placeholders in place, but
// publishing and live generation expect real values here.
//
// HTML templates (templates/*.html) reference these via {{TOKEN}} names that
// lib/blog.js fills at build time — see CHROME_TOKENS at the bottom.
// ============================================================================

export const CLIENT = {
  // --- identity & branding -------------------------------------------------
  fullName: 'Simon D',
  firstName: 'Simon',                          // used in prompt voice rules & email copy
  businessName: 'BottBott Business Systems',   // schema.org name, og:site_name
  // REVIEW(Simo): drafted role line — used in generation prompts; adjust wording as needed.
  description: 'the founder of BottBott Business Systems, who designs and builds AI-powered automation systems businesses own outright',
  // REVIEW(Simo): drafted from site copy — 1-2 sentence business description for JSON-LD.
  schemaDescription: 'BottBott Business Systems designs and builds AI-powered automation systems — content pipelines, outreach systems, and AI workflows for businesses — that clients own outright. No subscriptions, no vendor lock-in.',
  companyName: 'BottBott Business Systems',
  licenseReference: '',                        // no license line for BottBott

  // --- domains -------------------------------------------------------------
  siteDomain: 'www.bottbottgenai.com',             // primary content/SEO site, no protocol
  personalSiteDomain: 'bottbott.substack.com', // secondary site: the BottBott Substack
  // Substack publication whose posts feed the link catalog (lib/catalog.js reads its
  // /feed and /sitemap.xml). Empty if the client has no Substack: the catalog then
  // holds the blog's own posts only.
  substackDomain: 'bottbott.substack.com',

  // --- contact -------------------------------------------------------------
  contactEmail: 'simo@bottbottgenai.com',     // public contact address

  // --- access (Google account whitelist) -----------------------------------
  // The "creator" records voice memos; the "editor" reviews/publishes.
  // (Both currently map to the full editor role in lib/admin-auth.js.)
  // Creator and editor are both Simon on this build.
  creatorGoogleAccount: 'simon@bottbottgenai.com',
  editorGoogleAccount: 'simon@bottbottgenai.com',
  editorName: 'Simon',                                // reminder-email sign-off + from-name

  // --- social --------------------------------------------------------------
  linkedinUrl: 'https://www.linkedin.com/in/simon-d-ai-systems-director-building-for-change',
  googleMapsUrl: 'https://maps.google.com/?cid=3659021546116455577', // Google Business Profile — schema sameAs

  // --- geography (used in JSON-LD; adapt or empty out for non-local clients)-
  // FIXME(Simo): BottBott is worldwide/online, so no primary city or service
  // areas are set. Fill primaryCity only if you want a locality in JSON-LD.
  primaryCity: '',
  serviceAreas: [],                            // JSON-LD areaServed — empty for a worldwide business
  // REVIEW(Simo): drafted expertise tags — JSON-LD knowsAbout.
  expertiseTags: ['AI automation', 'business systems', 'AI content pipelines', 'workflow automation'],
  timezone: 'America/Chicago',                 // IANA tz — drives publish-date logic

  // --- JSON-LD schema --------------------------------------------------------
  // schema.org types for the business, most specific first,
  // e.g. ['RealEstateAgent', 'LocalBusiness'] — or just ['LocalBusiness'].
  // ProfessionalService — matches the homepage's canonical org node so Google
  // consolidates every page's org entity under the same @id + type.
  schemaTypes: ['ProfessionalService'],
  schemaImageUrl: 'https://www.bottbottgenai.com/BottBott.png', // logo image for JSON-LD "image"

  // --- pricing facts (injected into the generation prompts) ----------------
  // The single source of truth for any price, fee, or running cost the model may
  // state. One plain sentence each. A figure here wins over one recalled from a
  // voice memo: a published post once carried a stale price from an old
  // transcript, and another a "couple dollars a week" running cost that was
  // really under a dollar. Leave empty if the client's posts state no prices.
  pricingFacts: [
    "The autoblog system's current price is $1,800.",
    'The autoblog system costs a client less than a dollar a week to run.',
  ],

  // --- generation guardrails ------------------------------------------------
  // Public facts the speaker sometimes misstates when talking off the cuff.
  // Injected into the prompts as overrides: a misstated date or detail in a
  // transcript is never repeated in a post. (Oct 2026: a transcript said
  // ChatGPT launched in late 2023 and the draft, and the edit, kept it.)
  canonicalFacts: [
    'ChatGPT launched publicly on November 30, 2022.',
  ],
  // Client names (companies and people) that must never appear in a post, its
  // social drafts, or its metadata. Clients are described by role and industry
  // instead. Enforced in the prompts and as an error-level lint check.
  anonymizeNames: ['Wonderfish', 'James Colistra'],

  // --- topic taxonomy ------------------------------------------------------
  // Must match the CHECK constraints in supabase/schema.sql (topics + images),
  // the <option>s in admin/index.html, and the validator in scripts/seed.js.
  // Must stay in sync with the CHECK constraints (supabase/migrations/0001) and
  // the <option>s in admin/index.html.
  topicCategories: [
    'ai-roi-efficiency',
    'ai-powered-operations',
    'founder-productivity',
    'ai-content-visibility',
    'case-studies',
  ],

  // --- Add Content tab (AI topic generation) --------------------------------
  // Who the client is and what they write about; injected into every topic
  // generation / extraction prompt (lib/admin-topics-ai.js). 2-4 sentences:
  // name, profession, market, specialties, voice. Example:
  //   "You are helping Jane Doe, a family-law attorney with 20 years of
  //    experience in Sometown County. She specialises in mediation and
  //    custody cases, and also writes about local courts and community life.
  //    Her voice is plain, experienced, and first-person — never hypey."
  // REVIEW(Simo): drafted — tune the voice/specialty description to taste.
  topicAgentContext: 'You are helping Simon D, founder of BottBott Business Systems, an AI systems builder who designs automation systems — content pipelines, outreach systems, and AI workflows for businesses — that small businesses own outright. He writes about practical AI adoption, workflow automation, and owning your tools instead of renting platforms. His voice is plain, direct, and first-person — no hype, no fluff.',

  // --- image alt-text generation (api/admin/media.js) -----------------------
  // Comma-separated SEO keywords woven into generated alt text where natural,
  // e.g. "family law Sometown, custody attorney, Sometown County mediation".
  // REVIEW(Simo): drafted SEO keywords for generated image alt text.
  altTextKeywords: 'AI automation, business systems, workflow automation, AI content pipeline, BottBott',

  // --- external link claims (lib/links/claims.js) ---------------------------
  // What kinds of sentences are worth backing with an outside source on THIS
  // blog. The default in claims.js was written for local professionals
  // (statistics, regulations, government programs) and found almost nothing
  // to cite in posts about tools and platforms.
  linkClaimGuidance: {
    good: [
      'what a named platform, model, or company does or how it works (e.g. which search index a chatbot uses)',
      'what a company has said, announced, or published (a product update, a policy, documentation)',
      'a named standard, file, or protocol and what it does or does not do',
      'industry statistics, studies, surveys, and cost or pricing ranges for a category of work',
    ],
    bad: [
      "the author's own opinions, advice, and anecdotes",
      "anything about the author's own services, pricing, clients, or builds",
      'general reasoning or how-to steps',
    ],
  },

  // --- internal link pools (injected into the generation prompts) ----------
  // Pool A = the client's primary site pages, as a dash-list string.
  // Pool B = approved off-site links treated as internal, each an object
  // with a use-when condition; rendered into the prompt by prompts.js.
  internalLinkPoolA: `- Home: https://www.bottbottgenai.com/
- Systems: https://www.bottbottgenai.com/systems/
- The Autoblog System: https://www.bottbottgenai.com/autoblog/
- The Growth Package (website + Autoblog): https://www.bottbottgenai.com/growth-package/
- Warm Outreach: https://www.bottbottgenai.com/warm-outreach/
- LinkedIn Outreach Pipeline: https://www.bottbottgenai.com/linkedin-outreach-pipeline/
- How We Work: https://www.bottbottgenai.com/how-we-work/
- About: https://www.bottbottgenai.com/about/`,
  internalLinkPoolB: [
    {
      url: 'https://www.youtube.com/watch?v=EPqU1y5keOU',
      label: 'AI DIY podcast appearance',
      useWhen: 'Only when Simo references appearing on a podcast, being interviewed, or speaking publicly about his work.'
    },
    {
      url: 'https://bottbott.substack.com/',
      label: 'BottBott on Substack',
      useWhen: 'Only when Simo references his other writing on AI, systems, or building. Not as a general "read more" link.'
    },
    {
      url: 'https://www.lilidauphinee.com/',
      label: "Lili Dauphinee's art business",
      useWhen: "Only when Simo references his wife, her art business, or work he does on her operations. Never as a generic example."
    },
    {
      url: 'https://castghost.com/podcast-pitching-tool',
      label: 'CastGhost podcast pitching tool',
      useWhen: 'Only when Simo references pitching podcasts, podcast guesting, or CastGhost. Never as a generic example.'
    }
  ],

  // --- blog index page copy ------------------------------------------------
  // REVIEW(Simo): headline/subhead reuse the homepage posts-section copy.
  blogIndexTitle: 'Blog | BottBott Business Systems',  // <title> + og:title for /blog/
  blogHeroHeadline: 'Latest from BottBott',
  blogHeroSubhead: 'Practical guidance: No hype. No fluff. Just what works for your business.',
  blogIndexMetaDescription: 'Practical writing on AI systems, automation, and business workflows from BottBott Business Systems. No hype, no fluff — just what works.',

  // --- post CTA block ------------------------------------------------------
  // REVIEW(Simo): reuses the homepage CTA-banner + contact copy. Primary
  // action books the Calendly slot; /strategy-call/ stays as the secondary
  // send-a-note option in templates/post.html.
  calendlyUrl: 'https://calendly.com/simon-bottbottgenai/30min',
  postCtaHeading: 'Ready to have systems that actually work for you?',
  postCtaText: 'Book a free 30-minute strategy call. We will diagnose your biggest workflow pain point and see if there is a fit.',

  // --- admin UI ------------------------------------------------------------
  adminBrandName: 'BottBott',
};

// Convenience derived values used across the code.
export const SITE_ORIGIN = `https://${CLIENT.siteDomain}`;
export const ADMIN_URL = `${SITE_ORIGIN}/admin/`;
// Reminder/review emails read as coming from the editor (you), not the client.
// Strip a www. prefix: Resend verifies the bare domain, and sends from an
// unverified subdomain (noreply@www.…) are rejected.
export const FROM_EMAIL = `${CLIENT.editorName} <noreply@${CLIENT.siteDomain.replace(/^www\./, '')}>`;

// Tokens injected into templates/*.html by lib/blog.js at build time. Keep
// the keys in sync with the {{TOKEN}}s used in the HTML templates.
export function chromeTokens() {
  return {
    CLIENT_FULL_NAME: CLIENT.fullName,
    CLIENT_BUSINESS_NAME: CLIENT.businessName,
    CLIENT_SCHEMA_DESCRIPTION: CLIENT.schemaDescription,
    CLIENT_SITE_DOMAIN: CLIENT.siteDomain,
    CLIENT_PERSONAL_SITE_DOMAIN: CLIENT.personalSiteDomain,
    CLIENT_CONTACT_EMAIL: CLIENT.contactEmail,
    CLIENT_LINKEDIN_URL: CLIENT.linkedinUrl,
    CLIENT_GOOGLE_MAPS_URL: CLIENT.googleMapsUrl,
    CLIENT_PRIMARY_CITY: CLIENT.primaryCity,
    CLIENT_LICENSE_REFERENCE: CLIENT.licenseReference,
    SITE_ORIGIN,
    BLOG_INDEX_TITLE: CLIENT.blogIndexTitle,
    BLOG_HERO_HEADLINE: CLIENT.blogHeroHeadline,
    BLOG_HERO_SUBHEAD: CLIENT.blogHeroSubhead,
    BLOG_INDEX_META_DESCRIPTION: CLIENT.blogIndexMetaDescription,
    POST_CTA_HEADING: CLIENT.postCtaHeading,
    POST_CTA_TEXT: CLIENT.postCtaText,
    CALENDLY_URL: CLIENT.calendlyUrl,
    // areaServed / knowsAbout are JSON arrays in the schema block.
    CLIENT_SERVICE_AREAS_JSON: CLIENT.serviceAreas.map((c) => `\n      {"@type": "City", "name": ${JSON.stringify(c)}}`).join(','),
    CLIENT_EXPERTISE_TAGS_JSON: JSON.stringify(CLIENT.expertiseTags),
    // @type + image on the base JSON-LD business block.
    CLIENT_SCHEMA_TYPES_JSON: JSON.stringify(CLIENT.schemaTypes),
    CLIENT_SCHEMA_IMAGE_URL: CLIENT.schemaImageUrl,
  };
}
