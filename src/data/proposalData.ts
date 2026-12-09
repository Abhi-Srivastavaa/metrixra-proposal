export interface PillarRating {
  id: 'SEO' | 'AEO' | 'GEO';
  pillar: string;
  subtitle: string;
  rating: string;
  severity: 'fair' | 'weak';
  oneLineReason: string;
}

export interface BrandEntityProfile {
  id: string;
  brandName: string;
  legalOrProductLabel: string;
  domainOrPath: string;
  role: string;
  currentVisibility: string;
  coreStrength: string;
  keyCollisions: string[];
  criticalGaps: string[];
  growthOpportunity: string;
  priorityAction: string;
}

export interface CompetitorProfile {
  name: string;
  type: 'Aggregator' | 'Clone Domain' | 'Entity Collision';
  impactArea: string;
  whyTheyRank: string;
  metrixraEdge: string;
}

export interface AuditGap {
  id: string;
  category: 'SEO-Critical' | 'SEO-Hygiene' | 'AEO' | 'GEO';
  title: string;
  priority: 'Critical' | 'High' | 'Medium / Low';
  evidence: string;
  whyItMatters?: string;
  fix: string;
}

export interface ActionStep {
  step: number;
  horizon: 'Weeks 0–2: Stop the Damage' | 'Weeks 2–6: Build the Foundation' | 'Weeks 6–12: Win Citations';
  title: string;
  detail: string;
  refs: string;
}

export interface KpiProgressRow {
  kpi: string;
  baseline: string;
  target90Days: string;
}

export interface ProjectionSeriesPoint {
  month: number;
  conservative: number;
  base: number;
  ambitious: number;
  stoppedAfterM6: number;
}

export interface PhaseTimelineRow {
  phase: string;
  title: string;
  work: string;
  whatYouShouldSee: string;
}

export interface ProjectionKpiRow {
  kpi: string;
  month3: string;
  month6: string;
  month9: string;
  month12: string;
  confidence: string;
}

export interface ScenarioSeparatorRow {
  lever: string;
  conservative: string;
  base: string;
  ambitious: string;
}

export const PROPOSAL_META = {
  agency: 'Zapack',
  client: 'Metrix Research & Analytics',
  clientLegalName: 'Metrix Research and Analytics Pvt Ltd',
  flagshipProduct: 'MARKET PULSE Retail Measurement Service by Metrix',
  domain: 'https://www.metrixra.com/',
  preparedDate: '26 November 2026',
  auditScope:
    'Rendered page content, sitemap.xml (34 URLs listed), robots.txt, and live web searches across 6 deep-sampled URLs (homepage, /insights, /marketpulse-list, /fans-report, /about-us, and /insight/price-hikes-test-consumer-demand).',
  monthlyRetainerINR: 45000,
  monthlyRetainerFormatted: '₹45,000',
  sixMonthTotalFormatted: '₹2,70,000',
  currencyNote: 'per month (plus applicable GST)',
};

export const PILLAR_RATINGS: PillarRating[] = [
  {
    id: 'SEO',
    pillar: 'SEO (Technical + On-Page)',
    subtitle: 'Crawlability, metadata & site structure',
    rating: 'Weak–Fair',
    severity: 'fair',
    oneLineReason:
      'Crawlable and well linked, but duplicate metadata, no H1s, clone domains, broken sitemap, placeholder links.',
  },
  {
    id: 'AEO',
    pillar: 'AEO (Answer Engines & Voice)',
    subtitle: 'Direct answers, snippets & schema',
    rating: 'Weak',
    severity: 'weak',
    oneLineReason:
      'One FAQ block without FAQPage schema, no direct-answer summaries, and no definitional glossary pages.',
  },
  {
    id: 'GEO',
    pillar: 'GEO (AI Citations & LLMs)',
    subtitle: 'ChatGPT, Perplexity, Gemini & AI Overviews',
    rating: 'Weak',
    severity: 'weak',
    oneLineReason:
      'No citable public data pages, weak on-site E-E-A-T, inconsistent third-party profiles, and aggregators own the topic.',
  },
];

export const EXECUTIVE_TOP_PROBLEMS = [
  {
    rank: '01',
    title: 'Clone & staging domains outrank the real site for brand queries',
    summary:
      'metrixra.com.indiagri.in and matrix.indiagri.in serve copies of Metrixra pages (About, Market Pulse, Fans) and rank above the real domain in search results. The real domain appeared only in extended search.',
  },
  {
    rank: '02',
    title: 'Templated metadata & leaked template text',
    summary:
      'The homepage, /fans-report, and an insight article all return the identical title ("Metrix Research & Analytics | Retail Market Intelligence India") and meta description. Most pages lack an H1 and leak the stray text "heading banner" into headings and Google snippets.',
  },
  {
    rank: '03',
    title: 'Zero structured data, canonicals, or Open Graph tags',
    summary:
      'No JSON-LD schema, no visible self-referencing canonicals, and no Open Graph / Twitter Card tags were found on any sampled page.',
  },
  {
    rank: '04',
    title: 'Thin, uncited, mostly gated content',
    summary:
      'Report pages carry 350–450 words, About ~200 words, and articles 350–400 words. Headline figures lack source or methodology citations, and articles omit author bylines and machine-readable dates.',
  },
  {
    rank: '05',
    title: 'Stale and inconsistent XML sitemap',
    summary:
      'All lastmod dates are frozen at 2026-08-04, the header states 33 URLs while listing 34, it is absent from robots.txt, omits the 3 newest articles, and includes thin utility pages.',
  },
  {
    rank: '06',
    title: 'Entity ambiguity across both brand names',
    summary:
      '"Metrix" collides with MetrixLab (Toluna), Metrix.com, and Media Metrix; "Market Pulse" collides with Wikipedia’s MarketPulse household survey and a separate Tracxn "Market Pulse India" profile.',
  },
];

export const WORKING_STRENGTHS = [
  'Open robots.txt (User-agent: *, empty Disallow) — zero search or AI crawlers are currently blocked.',
  'Clear top-level information architecture: Market Pulse (reports), Metrix Consult, Insights, About, Contact.',
  'The Market Pulse list page (/marketpulse-list) has a unique title, unique meta description, keyword-aligned title, and a 7-question FAQ.',
  '/fans-report carries a keyword-aligned H1 ("Fans Market Report India") and a sensible H3 structure.',
  'Insight thumbnails include descriptive alt text, and articles contain strong quantitative hooks (e.g., 19% value growth in waterproofing, 1Q FY’26-27).',
  'Foundational trust pages exist: two office addresses, phone, email, T&C, privacy, refund, disclaimer pages, LinkedIn, and GTM installed.',
  'Third-party footprint exists off-site: LinkedIn (~1,900 followers), ZoomInfo, BuiltIn, Tracxn, and a December 2024 press release on ThePrint.',
];

export const TWO_BRAND_PROFILES: BrandEntityProfile[] = [
  {
    id: 'metrix-corporate',
    brandName: 'Metrix Research & Analytics',
    legalOrProductLabel: 'Corporate & Advisory Brand · Metrix Research and Analytics Pvt Ltd',
    domainOrPath: 'metrixra.com · /about-us · /consult · /insights',
    role: 'Institutional parent brand delivering custom retail consulting, primary market measurement, and industry commentary across India.',
    currentVisibility: 'Weak–Fair corporate identity; real domain buried behind indiagri.in clone domains on branded queries.',
    coreStrength:
      'Incorporated in 2004, MRSI Full Corporate Member since 2003, ~1,900 LinkedIn followers, two physical offices (including Noida), and Dec 2024 industry conclave coverage.',
    keyCollisions: [
      'MetrixLab (now Toluna)',
      'Metrix.com & Media Metrix',
      'ZoomInfo misclassified as "Advertising Networks"',
      'Conflicting headcount: 51–200 (ZoomInfo), 62 (Tracxn), 65 (BuiltIn)',
    ],
    criticalGaps: [
      '/about-us is ~200 words with no founding year, leadership bios, client logos, or methodology',
      'Missing Google Business Profile for the Noida office',
      'Insights lack author bylines, Person schema, and full publication/updated dates',
      'Zero Organization, LocalBusiness, or Article JSON-LD markup',
    ],
    growthOpportunity:
      'Establish unambiguous corporate authority using full legal naming, Person & Organization schema with sameAs links, aligned directory profiles, and named analyst bylines to unlock E-E-A-T and consulting inbound enquiries.',
    priorityAction:
      'De-index clone domains (S1), deploy Organization + LocalBusiness + Person schema, expand /about-us with verified 2003/2004 credentials, and claim Noida GBP.',
  },
  {
    id: 'market-pulse',
    brandName: 'Market Pulse',
    legalOrProductLabel: 'Flagship Data Product · MARKET PULSE Retail Measurement Service by Metrix',
    domainOrPath: '/marketpulse-list · /fans-report · /led-lighting · /rice-cookers',
    role: 'Syndicated SKU-level retail measurement (RMS) product tracking Indian consumer durables, electricals, appliances, and paints.',
    currentVisibility: 'Weak category visibility; overshadowed by global report aggregators despite owning primary Indian retail panel data.',
    coreStrength:
      'Primary RMS coverage across 660+ towns with top-5 fan brands (~70% market share) subscribing; flagship stats (₹20,000 Cr+ market, 80 Mn+ units, 25–30% BLDC share).',
    keyCollisions: [
      'Wikipedia MarketPulse household survey',
      'Separate "Market Pulse India" profile on Tracxn',
      'Clone pages ranking for Market Pulse & Fans queries on indiagri.in',
    ],
    criticalGaps: [
      '16 report pages average only 350–450 words with no free sample charts or methodology',
      'Sub-categories collapsed into single URLs; 6 Paints & Putty links point to dead "#"',
      'Headline numbers lack source citations ("Source: Metrix Market Pulse RMS, FY25...")',
      'Price shown as ₹200000.00 instead of Indian format ₹2,00,000 + tax treatment',
    ],
    growthOpportunity:
      'Break out dedicated sub-category pages (Ceiling Fans, BLDC, MCB, Wiring Devices, Mixer Grinders, Emulsions, Waterproofing), publish free "India Market Facts FY2025-26" hubs, and win primary-source citations in ChatGPT, Perplexity, and Google AI Overviews.',
    priorityAction:
      'Expand 16 report pages to 800–1,500 words with Product/Offer & FAQPage schema, build missing Paints & Putty / sub-category pages, and add citable RMS source attributions.',
  },
];

export const COMPETITIVE_LANDSCAPE: CompetitorProfile[] = [
  {
    name: 'MarkNtel Advisors',
    type: 'Aggregator',
    impactArea: '"India ceiling fan market" & category queries',
    whyTheyRank: 'Publicly indexable market summary pages, structured headings, and clear numeric snapshots for search & AI crawlers.',
    metrixraEdge: 'Secondary/modelled estimates vs. Metrixra’s primary SKU-level retail outlet audit across 660+ towns.',
  },
  {
    name: 'IMARC Group',
    type: 'Aggregator',
    impactArea: 'High-volume India consumer electricals SERPs & LLM citations',
    whyTheyRank: 'Consistent report templates with clean metadata, TOC previews, FAQs, and date stamps.',
    metrixraEdge: 'Aggregators show conflicting figures; Metrixra has actual brand-level & outlet-level RMS panel data.',
  },
  {
    name: 'Research and Markets',
    type: 'Aggregator',
    impactArea: 'Global syndication capturing broad B2B buyer intent',
    whyTheyRank: 'Massive domain authority, Product/Offer schema, and granular sub-category landing pages.',
    metrixraEdge: 'Reseller marketplace with no proprietary India panel; Metrixra can out-cite them on India-specific metrics.',
  },
  {
    name: 'Spherical Insights',
    type: 'Aggregator',
    impactArea: 'AI Overview & Perplexity retrieval for India market sizing',
    whyTheyRank: 'Free executive summaries with direct-answer prose formatted for snippet and LLM extraction.',
    metrixraEdge: 'Opening free "India Market Facts" pages with RMS methodology lets LLMs cite Metrixra as primary authority.',
  },
  {
    name: 'TechSci Research',
    type: 'Aggregator',
    impactArea: 'India appliances, lighting & electrical equipment queries',
    whyTheyRank: 'Dedicated URLs per sub-segment (e.g., BLDC vs ceiling fans) and visible publication dates.',
    metrixraEdge: 'Splitting collapsed URLs (/fans-report, /led-lighting) into sub-category pages directly captures this demand.',
  },
  {
    name: 'metrixra.com.indiagri.in & matrix.indiagri.in',
    type: 'Clone Domain',
    impactArea: 'Branded search results (currently outranking production)',
    whyTheyRank: 'Uncanonicalized staging/clone copies indexed by Google with older duplicate page copy.',
    metrixraEdge: 'Immediate 301 redirect, noindex + auth lock, and Search Console removal restores 100% branded equity.',
  },
];

export const SEO_CRITICAL_GAPS: AuditGap[] = [
  {
    id: 'S1',
    category: 'SEO-Critical',
    title: 'Clone domains indexed',
    priority: 'Critical',
    evidence:
      'metrixra.com.indiagri.in and matrix.indiagri.in returned About, Market Pulse, and Fans pages in search results, some with older copy.',
    fix: 'Identify who controls them. Remove, 301 redirect to production, or place behind authentication. Make staging noindex and unreachable. File Search Console removal requests.',
  },
  {
    id: 'S2',
    category: 'SEO-Critical',
    title: 'Duplicate title and meta description',
    priority: 'Critical',
    evidence:
      'Home, /fans-report, and /insight/price-hikes-test-consumer-demand all return "Metrix Research & Analytics | Retail Market Intelligence India" and the identical meta description.',
    fix: 'Assign unique titles & descriptions per page (e.g., "Fans Market Report India FY 2025-26 | Metrix Market Pulse"). Enforce mandatory metadata fields in CMS.',
  },
  {
    id: 'S3',
    category: 'SEO-Critical',
    title: 'No H1; template text leaks',
    priority: 'Critical',
    evidence:
      'Home, Insights, About, and article pages lack an H1. Headings read "heading banner Insights" and Google displays this in live search snippets.',
    fix: 'Add one descriptive H1 per page. Remove the stray "heading banner" string sitewide and fix skipped heading levels (H2→H4, H6 for package names).',
  },
  {
    id: 'S4',
    category: 'SEO-Critical',
    title: 'www vs non-www host mismatch',
    priority: 'High',
    evidence:
      'Sitemap uses https://metrixra.com/…, while internal links use https://www.metrixra.com/…. Browser attempt to open www appeared to redirect to apex (seen once, unconfirmed).',
    fix: 'Standardise on one canonical host and 301 redirect the other. Align sitemap, canonicals, and internal links. Verify status codes with curl -I.',
  },
  {
    id: 'S5',
    category: 'SEO-Critical',
    title: 'Stale, wrong XML sitemap',
    priority: 'High',
    evidence:
      'All lastmod = 2026-08-04. Header states 33 URLs but lists 34. Not referenced in robots.txt. Omits the 3 newest articles and includes thin listing pages (/insight-latest, /insight-other).',
    fix: 'Auto-generate sitemap from CMS with accurate lastmod dates. Add Sitemap directive to robots.txt. Drop utility pages and submit in Google Search Console.',
  },
  {
    id: 'S6',
    category: 'SEO-Critical',
    title: 'No canonical / OG / Twitter tags visible',
    priority: 'High',
    evidence: 'Absent across every sampled page (verify in raw View Source).',
    fix: 'Implement self-referencing rel="canonical" on every page plus og:title, og:description, og:image, og:type, and twitter:card tags.',
  },
  {
    id: 'S7',
    category: 'SEO-Critical',
    title: 'No structured data (JSON-LD)',
    priority: 'High',
    evidence: 'Zero JSON-LD blocks detected on any checked page.',
    fix: 'Deploy comprehensive JSON-LD schema plan covering Organization, WebSite, BreadcrumbList, Article, FAQPage, Product/Offer, LocalBusiness, and VideoObject.',
  },
  {
    id: 'S8',
    category: 'SEO-Critical',
    title: 'Shallow report catalog & dead links',
    priority: 'High',
    evidence:
      'Sub-categories share one URL (all fan types → /fans-report; all LED types → /led-lighting). Six Paints & Putty items link to "#", so those pages do not exist.',
    fix: 'Create dedicated landing pages per high-demand sub-category (ceiling fan, BLDC, MCB, wiring devices, mixer grinder, emulsions, waterproofing). Build or remove dead "#" links.',
  },
  {
    id: 'S9',
    category: 'SEO-Critical',
    title: 'Thin money & brand pages',
    priority: 'High',
    evidence: 'Report pages carry ~350–450 words; About ~200 words. No free preview or data sample is available.',
    fix: 'Expand each of the 16 report pages to 800–1,500 words: scope, methodology, panel size, sample charts, free key-findings excerpt, and FAQ.',
  },
  {
    id: 'S10',
    category: 'SEO-Critical',
    title: 'Modals dominate crawlable DOM text',
    priority: 'High',
    evidence: 'Three login / signup / enquiry modals render inside the initial DOM of every page.',
    fix: 'Lazy-load or mount modals on user click only; strip modal markup from initial server/HTML payload.',
  },
];

export const SEO_HYGIENE_GAPS: AuditGap[] = [
  {
    id: 'H1',
    category: 'SEO-Hygiene',
    title: 'Viewport blocks zoom (maximum-scale=1)',
    priority: 'Medium / Low',
    evidence: 'Meta viewport includes maximum-scale=1, restricting pinch-to-zoom.',
    fix: 'Remove maximum-scale=1 to resolve accessibility failure.',
  },
  {
    id: 'H2',
    category: 'SEO-Hygiene',
    title: 'Deprecated meta keywords on every page',
    priority: 'Medium / Low',
    evidence: 'Meta keywords tag is populated sitewide, including terms not present in page copy.',
    fix: 'Remove meta keywords tag across all templates.',
  },
  {
    id: 'H3',
    category: 'SEO-Hygiene',
    title: 'Apostrophe encoding bug in meta descriptions',
    priority: 'Medium / Low',
    evidence: 'Live snippets display "India s" and "Metrix s" due to broken apostrophe encoding.',
    fix: 'Fix UTF-8/HTML entity encoding sitewide so live SERP snippets read cleanly.',
  },
  {
    id: 'H4',
    category: 'SEO-Hygiene',
    title: 'Title length & missing brand suffix',
    priority: 'Medium / Low',
    evidence: 'Homepage title ~62 chars; Insights page title omits the brand name.',
    fix: 'Standardise page titles to 50–60 chars with consistent "| Metrixra" or "| Metrix Market Pulse" suffix.',
  },
  {
    id: 'H5',
    category: 'SEO-Hygiene',
    title: 'Placeholder links & malformed tel: URI',
    priority: 'Medium / Low',
    evidence:
      '"About Metrix" parent, Login/Signup, Subscribe, "Vote Now", and an empty anchor all link to "#". tel:97738 96700 contains whitespace.',
    fix: 'Replace placeholder "#" links with working routes or remove them; update phone link to tel:+919773896700.',
  },
  {
    id: 'H6',
    category: 'SEO-Hygiene',
    title: 'Unfinished UI components & copy typos',
    priority: 'Medium / Low',
    evidence:
      'CAPTCHA stuck on "Loading…", empty "Leader’s Speak" section, GTM URL rendered as visible text, typo "dekivered", stray "." under video heading, untitled YouTube embed.',
    fix: 'Resolve CAPTCHA script, populate or hide Leader’s Speak, clean stray text/typos, and add descriptive title attribute to YouTube iframe.',
  },
  {
    id: 'H7',
    category: 'SEO-Hygiene',
    title: 'Weak or meaningless image alt attributes',
    priority: 'Medium / Low',
    evidence: 'Logos use generic "Metrixra" or "Logo"; several icons use empty or meaningless alt text ("im").',
    fix: 'Set descriptive alt text for brand logos and meaningful visuals; use alt="" for purely decorative icons.',
  },
  {
    id: 'H8',
    category: 'SEO-Hygiene',
    title: 'Inconsistent URL slug conventions',
    priority: 'Medium / Low',
    evidence: 'Mixed naming patterns across /fans-report vs /led-lighting vs /rice-cookers.',
    fix: 'Establish one clean URL convention (e.g., /reports/fans-market-india) and 301 redirect legacy slugs.',
  },
  {
    id: 'H9',
    category: 'SEO-Hygiene',
    title: 'Interchangeable brand naming across site',
    priority: 'Medium / Low',
    evidence: '"Metrix", "Metrixra", and "Metrix Research and Analytics" are used inconsistently.',
    fix: 'Standardise naming hierarchy: corporate "Metrix Research & Analytics" and product "Market Pulse by Metrix".',
  },
  {
    id: 'H10',
    category: 'SEO-Hygiene',
    title: 'Non-Indian price formatting',
    priority: 'Medium / Low',
    evidence: 'Report pages render "₹200000.00" without Indian comma grouping or tax clarity.',
    fix: 'Format pricing in Indian numbering (₹2,00,000) and explicitly state GST/tax treatment.',
  },
  {
    id: 'H11',
    category: 'SEO-Hygiene',
    title: 'Month-only article dates & missing authors',
    priority: 'Medium / Low',
    evidence: 'Insight articles show month and year only, with no named author or "last updated" timestamp.',
    fix: 'Display full publication dates, named analyst bylines, and visible "Last updated" dates.',
  },
  {
    id: 'H12',
    category: 'SEO-Hygiene',
    title: 'Page speed & Core Web Vitals unverified',
    priority: 'Medium / Low',
    evidence: 'Shell/browser access could not measure CWV; heavy PNG assets and third-party scripts suspected.',
    fix: 'Audit mobile Core Web Vitals via PageSpeed Insights, compress PNGs to WebP/AVIF, and defer non-critical 3P scripts.',
  },
  {
    id: 'H13',
    category: 'SEO-Hygiene',
    title: 'Missing internal cross-linking & breadcrumbs',
    priority: 'Medium / Low',
    evidence: 'Report pages do not link to related reports, Insights, or Metrix Consult, and lack breadcrumbs.',
    fix: 'Add BreadcrumbList navigation and contextual cross-links between reports, Insights, and Consult services.',
  },
];

export const AEO_GAPS: AuditGap[] = [
  {
    id: 'A1',
    category: 'AEO',
    title: 'Single un-marked-up FAQ block',
    priority: 'High',
    evidence:
      'FAQ exists only on the Market Pulse list page with no FAQPage schema; one question is duplicated in a "Purchase Reports" section.',
    fix: 'Add 4–8 category-specific FAQs on every report page plus Consult, About, and Contact. Apply FAQPage schema wherever Q&A is visible.',
  },
  {
    id: 'A2',
    category: 'AEO',
    title: 'Zero definitional & glossary content',
    priority: 'High',
    evidence:
      'No explainer pages answering core buyer questions like "What is a retail measurement service?", "How is market share calculated?", or "What is a retail audit panel?".',
    fix: 'Publish a structured glossary/explainer hub opening each entry with a crisp 40–60 word direct answer before deeper expansion.',
  },
  {
    id: 'A3',
    category: 'AEO',
    title: 'Insight articles lack key-takeaways & HTML tables',
    priority: 'High',
    evidence: 'Findings appear purely as linear prose without executive bullets or structured HTML tables.',
    fix: 'Prepend a 3-bullet summary block to every article, render data in semantic HTML tables (never images), and place a 1-sentence answer below question H2s.',
  },
  {
    id: 'A4',
    category: 'AEO',
    title: 'Empty "What the reports provide" headings',
    priority: 'High',
    evidence: 'Headings like Market Size, Share, and Pricing appear on report pages without accompanying body copy.',
    fix: 'Write 2–3 explanatory sentences under each heading with a real example metric so search engines can index direct answers.',
  },
  {
    id: 'A5',
    category: 'AEO',
    title: 'Missing buyer-question fact hubs',
    priority: 'High',
    evidence: 'No public pages answering high-intent buyer queries such as "Which brands lead fans in India?" or "How many fan outlets are there?".',
    fix: 'Launch an annual "India Market Facts" hub per category where every figure carries date, geographic scope, and RMS source.',
  },
  {
    id: 'A6',
    category: 'AEO',
    title: 'Complete absence of schema architecture',
    priority: 'Critical',
    evidence: 'No JSON-LD markup found across corporate, catalog, report, or article templates.',
    fix: 'Deploy Organization (with sameAs), WebSite, BreadcrumbList, Article, FAQPage, CollectionPage/ItemList, Product/Offer, LocalBusiness (both offices), and VideoObject; validate with Rich Results Test.',
  },
  {
    id: 'A7',
    category: 'AEO',
    title: 'No Google Business Profile for Noida office',
    priority: 'Medium / Low',
    evidence: 'Live web searches did not surface a Google Business Profile for the Noida office.',
    fix: 'Verify status, claim, and complete GBP for both offices with consistent Name, Address, Phone (NAP) matching LocalBusiness schema.',
  },
];

export const GEO_GAPS: AuditGap[] = [
  {
    id: 'G1',
    category: 'GEO',
    title: 'Aggregators dominate AI & SERP retrieval',
    priority: 'Critical',
    evidence:
      'For "India ceiling fan market", results were MarkNtel, IMARC, Research and Markets, Spherical Insights, and TechSci. Metrixra did not appear.',
    whyItMatters: 'These are the exact pages AI engines retrieve and cite; their figures conflict, creating an opening for a primary source.',
    fix: 'Publish free "India fans market – key facts FY2025-26" pages sourced from proprietary RMS data with explicit scope and method.',
  },
  {
    id: 'G2',
    category: 'GEO',
    title: 'Uncited headline statistics',
    priority: 'Critical',
    evidence:
      'Stats on /fans-report (₹20,000 Cr+, 8–10% CAGR, 80 Mn+ units, 25–30% BLDC share) carry no source, definition, or basis year.',
    whyItMatters: 'LLMs systematically discount or skip uncited statistics.',
    fix: 'Append "Source: Metrix Market Pulse RMS, FY25, N outlets, X towns" beside every public figure and link to a dedicated methodology page.',
  },
  {
    id: 'G3',
    category: 'GEO',
    title: 'Weak on-site E-E-A-T signals',
    priority: 'High',
    evidence: 'About lacks founding year, leadership, clients, methodology, or credentials. Insights have no named authors.',
    whyItMatters: 'AI retrieval and quality systems prioritise named domain experts and verifiable corporate history.',
    fix: 'Add leadership bios (Person schema), analyst author boxes on Insights, client logos or anonymised case studies, and a public methodology page.',
  },
  {
    id: 'G4',
    category: 'GEO',
    title: 'Credibility proof trapped off-site',
    priority: 'High',
    evidence:
      'Third-party sources cite 660+ towns of coverage, MRSI Full Corporate Member since 2003, top-5 fan brands (~70% market) subscribing, 2004 incorporation, and Dec 2024 conclave.',
    whyItMatters: 'Unstated proof on the primary domain cannot be reliably cited by LLMs.',
    fix: 'Verify these milestones internally, then publish them prominently with dates on /about-us and Market Pulse pages.',
  },
  {
    id: 'G5',
    category: 'GEO',
    title: 'Brand entity collision across Metrix & Market Pulse',
    priority: 'High',
    evidence:
      '"Metrix" collides with MetrixLab (Toluna), Metrix.com, Media Metrix; "Market Pulse" collides with Wikipedia MarketPulse survey and a separate Tracxn "Market Pulse India" entry.',
    whyItMatters: 'Language models may merge or misattribute facts across similarly named entities.',
    fix: 'Use full legal name "Metrix Research and Analytics Pvt Ltd" in About/schema/PR, brand the product "MARKET PULSE Retail Measurement Service by Metrix", and wire sameAs links.',
  },
  {
    id: 'G6',
    category: 'GEO',
    title: 'Inconsistent third-party entity profiles',
    priority: 'Medium / Low',
    evidence:
      'Headcount varies: 51–200 (ZoomInfo), 62 (Tracxn), 65 (BuiltIn). ZoomInfo categorises the firm under "Advertising Networks". No Crunchbase or Wikidata entry found.',
    whyItMatters: 'Conflicting factual attributes lower entity confidence scores in Knowledge Graphs.',
    fix: 'Harmonise descriptions, category, headcount, and URLs across LinkedIn, Crunchbase, Tracxn, ZoomInfo, BuiltIn, and GBP; evaluate Wikidata.',
  },
  {
    id: 'G7',
    category: 'GEO',
    title: 'Low publishing cadence & no freshness stamps',
    priority: 'Medium / Low',
    evidence: 'Six articles published Jun–Oct 2026 with month-only dates and one empty section.',
    whyItMatters: 'Content freshness and regular cadence are strong retrieval signals for AI search.',
    fix: 'Commit to a monthly data-led insight schedule with full dates and "Last updated" tags tied to report releases.',
  },
  {
    id: 'G8',
    category: 'GEO',
    title: 'Missing llms.txt (404)',
    priority: 'Medium / Low',
    evidence: 'https://www.metrixra.com/llms.txt returns 404.',
    whyItMatters: 'Optional signal, not a direct ranking factor, but aids structured AI agent discovery.',
    fix: 'Publish a concise llms.txt indexing key report, methodology, and insight URLs.',
  },
  {
    id: 'G9',
    category: 'GEO',
    title: 'Undefined AI-crawler governance policy',
    priority: 'Medium / Low',
    evidence: 'robots.txt is completely open with no explicit policy separating public summaries from gated assets.',
    whyItMatters: 'Deliberate crawler governance ensures public summaries earn citations while paid deliverables stay protected.',
    fix: 'Keep public fact/report overview pages open to GPTBot, ClaudeBot, and PerplexityBot while gating paid report deliverables behind login.',
  },
  {
    id: 'G10',
    category: 'GEO',
    title: 'Actual AI visibility unmeasured',
    priority: 'High',
    evidence: 'Zero baseline tracking exists across ChatGPT, Perplexity, Gemini, or Google AI Overviews.',
    whyItMatters: 'Without prompt benchmarking, citation gains remain invisible.',
    fix: 'Create a 30–50 prompt benchmark suite (e.g., "top retail measurement companies India", "India BLDC fan market share") and track weekly mention/citation share.',
  },
];

export const ALL_GAPS: AuditGap[] = [
  ...SEO_CRITICAL_GAPS,
  ...SEO_HYGIENE_GAPS,
  ...AEO_GAPS,
  ...GEO_GAPS,
];

export const ACTION_PLAN: ActionStep[] = [
  {
    step: 1,
    horizon: 'Weeks 0–2: Stop the Damage',
    title: 'Resolve clone domains',
    detail: 'De-index metrixra.com.indiagri.in and matrix.indiagri.in via 301/auth/noindex & Search Console removal. Highest immediate impact on brand equity.',
    refs: 'S1',
  },
  {
    step: 2,
    horizon: 'Weeks 0–2: Stop the Damage',
    title: 'Fix www/apex, canonicals, sitemap & robots.txt',
    detail: 'Enforce single canonical host via 301, deploy self-referencing canonicals, auto-generate XML sitemap with real lastmod, and add Sitemap line to robots.txt.',
    refs: 'S4–S6',
  },
  {
    step: 3,
    horizon: 'Weeks 0–2: Stop the Damage',
    title: 'Unique titles & meta descriptions for all 34 URLs',
    detail: 'Eliminate duplicated homepage metadata across reports/articles and resolve the apostrophe encoding bug ("India s").',
    refs: 'S2, H3',
  },
  {
    step: 4,
    horizon: 'Weeks 0–2: Stop the Damage',
    title: 'Deploy descriptive H1s & strip leaked template text',
    detail: 'Add one unique H1 per page, remove stray "heading banner" string, and repair skipped heading levels.',
    refs: 'S3',
  },
  {
    step: 5,
    horizon: 'Weeks 0–2: Stop the Damage',
    title: 'Fix broken links, tel:, CAPTCHA, viewport & stray text',
    detail: 'Repair "#" links, whitespace in tel:, stuck CAPTCHA, maximum-scale=1 zoom block, "dekivered" typo, and modal DOM bloat.',
    refs: 'S10, Sec 3.2',
  },
  {
    step: 6,
    horizon: 'Weeks 0–2: Stop the Damage',
    title: 'Add Organization + WebSite schema & Open Graph tags sitewide',
    detail: 'Establish corporate entity graph and clean social link previews across all templates.',
    refs: 'S6, A6',
  },
  {
    step: 7,
    horizon: 'Weeks 2–6: Build the Foundation',
    title: 'Expand the 16 report pages to 800–1,500 words',
    detail: 'Add scope, methodology, panel size, sample charts, free key-findings excerpt, sourced RMS stats, and 4–8 FAQs with FAQPage + Product/Offer schema.',
    refs: 'S9, A1, G2',
  },
  {
    step: 8,
    horizon: 'Weeks 2–6: Build the Foundation',
    title: 'Launch unique sub-category & missing Paints/Putty pages',
    detail: 'Break out dedicated pages for Ceiling Fans, BLDC, MCB, Wiring Devices, Mixer Grinders, Emulsions, and Waterproofing.',
    refs: 'S8',
  },
  {
    step: 9,
    horizon: 'Weeks 2–6: Build the Foundation',
    title: 'Publish Methodology page & expand About with verified E-E-A-T',
    detail: 'Showcase leadership bios (Person schema), 2004 incorporation, MRSI membership since 2003, 660+ towns coverage, and client case studies.',
    refs: 'G3, G4',
  },
  {
    step: 10,
    horizon: 'Weeks 2–6: Build the Foundation',
    title: 'Deploy Article schema, author bylines & full dates on Insights',
    detail: 'Add 3-bullet takeaways, semantic HTML tables, full publication dates, and "Last updated" timestamps.',
    refs: 'A3, A6, G7',
  },
  {
    step: 11,
    horizon: 'Weeks 2–6: Build the Foundation',
    title: 'Align third-party profiles & claim Noida Google Business Profile',
    detail: 'Synchronise LinkedIn, Crunchbase, Tracxn, ZoomInfo, BuiltIn, and GBP with LocalBusiness schema.',
    refs: 'G6, A7',
  },
  {
    step: 12,
    horizon: 'Weeks 6–12: Win Citations',
    title: 'Launch free "India Market Facts" category hubs & glossary',
    detail: 'Publish open 40–60 word direct-answer explainers and dated RMS fact sheets designed for AI retrieval.',
    refs: 'A2, A5, G1',
  },
  {
    step: 13,
    horizon: 'Weeks 6–12: Win Citations',
    title: 'Establish regular monthly data-led insight cadence',
    detail: 'Publish monthly insights anchored to report releases with internal cross-links back to commercial report pages.',
    refs: 'G7',
  },
  {
    step: 14,
    horizon: 'Weeks 6–12: Win Citations',
    title: 'Execute Digital PR with trade media & associations',
    detail: 'Distribute citable RMS statistics to Indian trade publications and industry associations to earn authoritative backlinks and entity mentions.',
    refs: 'G1, G4',
  },
  {
    step: 15,
    horizon: 'Weeks 6–12: Win Citations',
    title: 'Start weekly 30–50 prompt AI-visibility tracking',
    detail: 'Monitor brand & Market Pulse citations across ChatGPT, Perplexity, Gemini, and Google AI Overviews weekly.',
    refs: 'G10',
  },
];

export const NINETY_DAY_KPIS: KpiProgressRow[] = [
  { kpi: 'Clone-domain URLs indexed', baseline: 'Present', target90Days: '0' },
  { kpi: 'Pages with unique title + meta description', baseline: 'Template pages duplicate', target90Days: '100%' },
  { kpi: 'Pages with valid schema (Rich Results Test)', baseline: '0', target90Days: '100% of templates' },
  { kpi: 'Indexed pages vs sitemap in Search Console', baseline: 'Verify', target90Days: '95%+' },
  {
    kpi: 'Non-brand impressions for category queries (fans, MCB, wiring devices…)',
    baseline: 'Verify in Search Console',
    target90Days: 'Rising month on month',
  },
  {
    kpi: 'AI prompt set: share of prompts mentioning/citing metrixra.com',
    baseline: 'Not measured',
    target90Days: 'Set baseline, then grow',
  },
  { kpi: 'Branded search: real domain ranks above any clone', baseline: 'No (in live searches)', target90Days: 'Yes' },
];

export const VERIFY_BEFORE_ACTING = [
  'View Source on homepage, /fans-report, and one article to verify canonical, OG, JSON-LD, and confirm whether duplicate titles are server-side or fetch artefacts.',
  'Run curl -I to inspect http→https and www↔apex redirect chains and HTTP status codes.',
  'Audit Google Search Console coverage, indexed vs submitted URLs, canonical host property, and clone-domain classification.',
  'Run PageSpeed Insights on mobile to establish real Core Web Vitals and PNG/script bottlenecks.',
  'Inspect routing for /insight/continued-bldc-growth-posing-new-challenges (returned Insights listing in one fetch while another article returned body copy).',
  'Confirm off-site G4 metrics internally (660+ towns, MRSI membership since 2003, top-5 fan brands ~70% share, 2004 incorporation) before publishing on-site.',
];

// 12-Month Projection Curve Data (Index baseline = 100 at Month 0)
// Faithfully matches PDF 2 Chart & Headline Table (M3, M6, M9, M12 exact checkpoints)
export const PROJECTION_SERIES: ProjectionSeriesPoint[] = [
  { month: 0, conservative: 100, base: 100, ambitious: 100, stoppedAfterM6: 100 },
  { month: 1, conservative: 101, base: 104, ambitious: 108, stoppedAfterM6: 104 },
  { month: 2, conservative: 104, base: 114, ambitious: 124, stoppedAfterM6: 114 },
  { month: 3, conservative: 110, base: 130, ambitious: 150, stoppedAfterM6: 130 },
  { month: 4, conservative: 118, base: 150, ambitious: 185, stoppedAfterM6: 150 },
  { month: 5, conservative: 128, base: 174, ambitious: 230, stoppedAfterM6: 174 },
  { month: 6, conservative: 140, base: 200, ambitious: 280, stoppedAfterM6: 200 },
  { month: 7, conservative: 152, base: 232, ambitious: 342, stoppedAfterM6: 215 },
  { month: 8, conservative: 165, base: 266, ambitious: 415, stoppedAfterM6: 225 },
  { month: 9, conservative: 180, base: 300, ambitious: 490, stoppedAfterM6: 230 },
  { month: 10, conservative: 194, base: 336, ambitious: 555, stoppedAfterM6: 226 },
  { month: 11, conservative: 208, base: 368, ambitious: 605, stoppedAfterM6: 218 },
  { month: 12, conservative: 220, base: 400, ambitious: 650, stoppedAfterM6: 210 },
];

export const HEADLINE_SCENARIOS = [
  {
    scenario: 'Conservative',
    m3: '×1.1',
    m6: '×1.4',
    m9: '×1.8',
    m12: '×2.2',
    m6Val: 1.4,
    m12Val: 2.2,
    note: 'Slower dev fixes, 1–2 pages/month, content mostly gated.',
  },
  {
    scenario: 'Base Case (Target)',
    m3: '×1.3',
    m6: '×2.0',
    m9: '×3.0',
    m12: '×4.0',
    m6Val: 2.0,
    m12Val: 4.0,
    note: 'Core fixes weeks 1–6, 4–6 pages/month, weekly SME input, selective free facts.',
  },
  {
    scenario: 'Ambitious',
    m3: '×1.5',
    m6: '×2.8',
    m9: '×4.9',
    m12: '×6.5',
    m6Val: 2.8,
    m12Val: 6.5,
    note: 'Dedicated sprint weeks 1–4, 6–8 pages/month + monthly category fact hubs & PR.',
  },
  {
    scenario: 'Base Case (if SEO stops after M6)',
    m3: '×1.3',
    m6: '×2.0',
    m9: '×2.3',
    m12: '×2.1',
    m6Val: 2.0,
    m12Val: 2.1,
    note: 'Second-half compounding is lost; momentum peaks at M9 and decays by M12.',
  },
];

export const PHASE_TIMELINE: PhaseTimelineRow[] = [
  {
    phase: 'Months 1–2',
    title: 'Foundations',
    work: 'Resolve clone domains, www/apex redirects, canonicals, sitemap, unique titles, H1s, schema, GA4/GSC analytics & conversion tracking.',
    whatYouShouldSee:
      'Little traffic change initially; possible minor wobble as Google consolidates duplicates. Cleaner indexing, real domain outranks clones on brand queries, impressions start rising.',
  },
  {
    phase: 'Months 3–4',
    title: 'Content Build',
    work: 'Expand 16 report pages, launch sub-category landing pages, FAQ & methodology pages, author bylines and full dates on Insights.',
    whatYouShouldSee:
      'Impressions and ranking keywords expand first; clicks lag 3–6 months as newly built pages mature.',
  },
  {
    phase: 'Months 5–6',
    title: 'Authority',
    work: 'Launch free category fact pages, glossary, leadership credentials, third-party profile clean-up, and initial Digital PR placements.',
    whatYouShouldSee:
      'Clicks accelerate on non-brand category queries; first citations appear in retrieval-based AI answers; organic enquiries begin moving.',
  },
  {
    phase: 'Months 7–9',
    title: 'Compounding',
    work: 'Maintenance cadence: 2–3 new or refreshed pages per month plus one data-led insight report.',
    whatYouShouldSee:
      'Steepest growth curve in the Base Case as Months 3–6 assets mature. Rankings for competitive category terms stabilise on Page 1.',
  },
  {
    phase: 'Months 10–12',
    title: 'Consolidation',
    work: 'Refresh category fact pages with latest FY data, extend into adjacent categories, sustain editorial links and citations.',
    whatYouShouldSee:
      'Steady continued growth; share of AI answers citing metrixra.com becomes measurable and trend-able.',
  },
];

export const PROJECTION_KPIS_BASE: ProjectionKpiRow[] = [
  { kpi: 'Non-brand impressions', month3: '×1.6', month6: '×3.0', month9: '×5.0', month12: '×7.0', confidence: 'Medium' },
  { kpi: 'Non-brand organic clicks', month3: '×1.3', month6: '×2.0', month9: '×3.0', month12: '×4.0', confidence: 'Medium' },
  { kpi: 'Keywords ranking in top 10', month3: '×2', month6: '×4', month9: '×7', month12: '×10', confidence: 'Low–medium (small base)' },
  { kpi: 'Organic enquiries / report purchases', month3: '×1.1', month6: '×1.5', month9: '×2.3', month12: '×3.0', confidence: 'Low–medium' },
  { kpi: 'Share of tracked AI prompts citing metrixra.com', month3: '0–5%', month6: '8–15%', month9: '15–25%', month12: '20–35%', confidence: 'Low' },
  { kpi: 'Indexed pages match sitemap; clones gone; schema live', month3: 'Done', month6: 'Held', month9: 'Held', month12: 'Held', confidence: 'High' },
];

export const SCENARIO_SEPARATORS: ScenarioSeparatorRow[] = [
  {
    lever: 'Developer capacity',
    conservative: 'Fixes slip; schema and templates land late',
    base: 'Core fixes shipped in weeks 1–6',
    ambitious: 'Dedicated dev sprint in weeks 1–4',
  },
  {
    lever: 'Content velocity',
    conservative: '1–2 pages a month',
    base: '4–6 expanded or new pages/month (M1–6)',
    ambitious: '6–8 pages/month plus free fact hubs',
  },
  {
    lever: 'Subject-matter input',
    conservative: 'Ad hoc, slow sign-off',
    base: 'Weekly 2–3 hours from Metrixra analysts',
    ambitious: 'Named experts publishing, fully bylined',
  },
  {
    lever: 'Free public data',
    conservative: 'Stays mostly gated',
    base: 'A few selective free key-fact pages',
    ambitious: 'Fact pages per category, refreshed monthly',
  },
  {
    lever: 'Off-site authority',
    conservative: 'Little outreach',
    base: 'Profile clean-up and a few placements',
    ambitious: 'Steady trade-media and association citations',
  },
  {
    lever: 'Competition & algorithm',
    conservative: 'Core update hits; aggregators out-publish',
    base: 'Neutral competitive response',
    ambitious: 'Aggregators remain slow to respond',
  },
];

export const RISKS_AND_CAVEATS = [
  {
    title: 'Unknown traffic baseline',
    detail:
      'No Search Console or GA4 baseline was available; if current traffic is small, multiples look high while absolute gains are modest—recalibrate after 60–90 days of real data.',
  },
  {
    title: 'Gated content limits the ceiling',
    detail:
      'Paid reports are the revenue product, so public overview pages must deliver enough analytical substance to rank and earn citations without giving full reports away.',
  },
  {
    title: 'Aggregators are entrenched competitors',
    detail:
      'MarkNtel, IMARC, and peers dominate "India … market" queries; projections assume Metrixra surfaces primary RMS statistics publicly.',
  },
  {
    title: 'Entity ambiguity slows brand recovery',
    detail:
      '"Metrix" and "Market Pulse" overlap with established third-party entities, requiring disciplined schema and off-site consistency.',
  },
  {
    title: 'Algorithm volatility',
    detail:
      'Search updates can shift monthly metrics in either direction; evaluate performance on quarterly trends rather than weekly swings.',
  },
  {
    title: 'FAQ rich result limitations',
    detail:
      'Google restricted visible FAQ snippets in 2023; FAQPage schema is deployed for AI retrieval and answer clarity rather than counted in click projections.',
  },
  {
    title: 'AI citation volatility',
    detail:
      'LLM retrieval mechanics evolve faster than classic search rankings, making AI prompt share the least predictable metric.',
  },
];

export const RECOMMENDED_NEXT_STEPS = [
  'Connect Google Search Console and GA4 immediately to capture clean pre-change baseline data (using a connector such as Windsor.ai for unified reporting).',
  'Configure conversion tracking for consultation enquiries, "Buy Now" report clicks, and newsletter/portal sign-ups, isolating organic search traffic.',
  'Lock in the execution effort tier (Conservative, Base Case, or Ambitious) with Zapack, Metrixra’s dev team, and analyst leads prior to Month 1.',
  'Resolve the indiagri.in clone-domain issue first—it affects every downstream branded and organic metric.',
  'Conduct formal recalibration reviews at Day 60 and Day 90, replacing scenario multiples with observed GSC/GA4 actuals.',
];

export const ZAPACK_RETAINER_BREAKDOWN = [
  {
    pillar: '01. Technical SEO & Clone Remediation',
    allocation: 'Weeks 0–6 Priority + Ongoing Monitoring',
    deliverables: [
      'Coordinate clone-domain de-indexing (metrixra.com.indiagri.in, matrix.indiagri.in) & GSC removal filings',
      'Canonical host alignment (www vs apex), dynamic XML sitemap, robots.txt & llms.txt governance',
      'Full JSON-LD schema suite (Organization, LocalBusiness, Product/Offer, Article, FAQPage, BreadcrumbList)',
      'Sitewide metadata, H1 hierarchy, template bug & Core Web Vitals remediation specs',
    ],
  },
  {
    pillar: '02. Report & Sub-Category Content Architecture',
    allocation: '4–6+ Pages / Month',
    deliverables: [
      'Expand 16 Market Pulse report pages to 800–1,500 words with scope, panel specs & sample charts',
      'Build dedicated sub-category landing pages (Ceiling Fans, BLDC, MCB, Wiring Devices, Emulsions, Waterproofing)',
      'Resolve dead "#" Paints & Putty navigation and unify URL slug & Indian ₹ formatting standards',
      'Editorial optimisation of Insights with 3-bullet takeaways, HTML data tables & analyst bylines',
    ],
  },
  {
    pillar: '03. AEO & GEO Primary-Source Citation Engine',
    allocation: 'Continuous Authority Build',
    deliverables: [
      'Launch open "India Market Facts FY2025-26" hubs & 40–60 word RMS glossary explainers',
      'Add standardised RMS source citations beside every public statistic to capture LLM citations',
      'Entity disambiguation across LinkedIn, Tracxn, ZoomInfo, BuiltIn, Crunchbase & Noida GBP',
      'Monthly 30–50 prompt AI-visibility tracking across ChatGPT, Perplexity, Gemini & Google AI Overviews',
    ],
  },
  {
    pillar: '04. Analytics, Conversion Tracking & Reporting',
    allocation: 'Monthly Executive Cadence',
    deliverables: [
      'GA4 + Search Console + Windsor.ai unified performance & organic revenue attribution dashboard',
      'Event tracking on "Buy Now", report sample downloads & Metrix Consult enquiry forms',
      '60-day and 90-day baseline recalibration reviews with Metrixra leadership',
    ],
  },
];

export const AUDIT_SOURCES = [
  'https://www.metrixra.com/ and sampled pages: /marketpulse-list, /fans-report, /about-us, /insights, /insight/price-hikes-test-consumer-demand',
  'https://www.metrixra.com/robots.txt, /sitemap.xml, /llms.txt (404)',
  'Indexed clone domains observed in search: metrixra.com.indiagri.in, matrix.indiagri.in',
  'Third-party profiles: LinkedIn (Metrix Research and Analytics), ZoomInfo, BuiltIn, Tracxn, ThePrint press release (Dec 2024)',
  'Competing search aggregator benchmarks: MarkNtel Advisors, IMARC Group, Research and Markets, Spherical Insights, TechSci Research',
];
