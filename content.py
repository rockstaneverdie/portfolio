# Portfolio content. Edit text here, then run `python3 tools/build.py`.

SITE_URL = "https://rockstaneverdie.github.io/portfolio"

PROFILE = {
    "name": "vladimir vizhunov",
    "handle": "stillrocksta",
    "role": "design / code · almaty",
    "email": "",  # optional; footer CTA falls back to Telegram
    "telegram": "stillrocksta",
    "instagram": "stillrocksta",
    "github": "rockstaneverdie",
    "linkedin": "https://www.linkedin.com/in/vladimir-vizhunov-5964213b5/",
    "intro": "I design brands, interfaces and the tools around them — and I build them too.",
    "intro_em": "and I build them too.",
    "description": "Designer and web developer in Almaty. Live websites and landing pages, design systems, product UI and internal tools.",
    "about": [
        "I work across identity, interfaces and marketing. Most of the work here was made for MIREX, "
        "an exhibition-stand builder: the company website and its landing pages, a web design system, "
        "internal tools, sales decks, a mascot, social campaigns and print. On the side I build KoKo, "
        "my iOS app for learning Russian Sign Language.",
        "I like systems: tokens instead of hex codes, components instead of copies, a script instead "
        "of fifty manual exports. When a tool doesn't exist, I design it and ship it myself — "
        "mostly for the web with Next.js and TypeScript, sometimes for iOS in Swift.",
        "I use AI image models as a production tool, with art direction and clean-up on top. "
        "Where a visual is AI-assisted, the case says so.",
    ],
    "skills": [
        ("Design", "Design systems, UI/UX, web, identity, presentations, social, print"),
        ("Tools", "Figma (variables, components, Slides), Figma API, Photoshop, ChatGPT/Gemini image models"),
        ("Code", "TypeScript, React, Next.js, Svelte, HTML/CSS · Swift and SwiftUI for iOS · Python for asset pipelines"),
        ("Web platforms", "Tilda with custom code, Supabase, Yandex Cloud (functions, object storage), GitHub Actions"),
    ],
}

UI = {
    "lang": "en",
    "other": "ru",
    "other_label": "RU",
    "other_name": "Русская версия",
    "nav": ("Work", "About", "Contact"),
    "sites_title": "Sites & landing pages",
    "sites_note": "{n} live projects · 2026",
    "sites_lead": "Websites I designed and built end to end — from the layout to the code that runs on the live domain.",
    "work_title": "Selected work",
    "work_note": "{n} case studies · 2026",
    "more": "More",
    "about": "About",
    "back": "← All work",
    "next": "Next case",
    "case": "Case study →",
    "live": "Open the live site",
    "scroll_hint": "Scroll inside the frame.",
    "scrollable": "Scrollable.",
    "close": "Close",
    "foot_lead": "Have a project or a role in mind?",
    "foot_cta": "Let's talk →",
    "set_in": "Set in",
}

# Live websites. Same block types as CASES plus "browser" (an image in a browser frame).
SITES = [
    {
        "slug": "site-company",
        "title": "MIREX company website",
        "url": "https://xn----otbhfvi6f.xn--p1ai/",
        "domain": "мир-экс.рф",
        "summary": "The company's main website: 18 case pages, a frame-by-frame story of how a stand gets built, and one lead form wired to the CRM.",
        "cover": "site-company/hero",
        "tags": ["Website", "Tilda + custom code", "Responsive"],
        "meta": [("Role", "Designer & front-end developer"), ("Client", "MIREX"), ("Year", "2026"), ("Stack", "Tilda, HTML/CSS/JS, Bitrix24")],
        "blocks": [
            {"t": "text", "h": "Context", "p": [
                "In November the old site went down together with its hosting, and the company needed a replacement fast. "
                "Marketing gave me a brief as a Figma board. I first built the site as a static page generated from a "
                "single data file — texts and cases in Python, one build command — so we could rework blocks together "
                "every day. Once the structure settled, I moved it to Tilda, where the marketing team can edit it without me."]},
            {"t": "browser", "src": "site-company/hero", "url": "мир-экс.рф", "cap": "First screen: the five strongest stands rotate on their own, with pause and progress dots."},
            {"t": "text", "h": "Design decisions", "p": [
                "The site uses the same language as the company's landing pages: lowercase Affect headlines with one "
                "accent word in green, Montserrat for text, a graphite overlay on photos instead of glass effects.",
                "The logo sits on the cover, and the header shows it only once the header starts floating — so two logos "
                "never stack on the first screen. Numbers, clients and the showreel are pulled into one block right after "
                "the cover, because that is what a buyer checks first."]},
            {"t": "img", "src": "site-company/about", "cap": "About block: positioning, a looping showreel and the key numbers in one card."},
            {"t": "img", "src": "site-company/projects", "cap": "Projects: each card opens a case page with the show, venue, area and year."},
            {"t": "text", "h": "Frame by frame", "p": [
                "How the company works — from design to dismantling — is told as a sticky scroll scene: a full-screen photo, "
                "a stage number and a short text change as you scroll, and a strip of all seven stages shows where you are. "
                "On phones the scene turns into a simple list with photos shown whole in 3:2."]},
            {"t": "grid", "cols": 2, "items": [
                {"src": "site-company/process-1", "cap": "Stage 01 — design and estimate."},
                {"src": "site-company/process-2", "cap": "Stage 05 — on-site build."},
            ]},
            {"t": "text", "h": "How it is built", "p": [
                "No page is made of Tilda's generated blocks. The header and the overlays — the form modal, cookie notice, "
                "back-to-top — are shared blocks reused on every page; each page adds only its own markup and a few lines "
                "of CSS under one prefix, so styles never leak into Tilda's own. A new page is lighter and edits to the "
                "header happen in one place.",
                "Case photos were upscaled with Real-ESRGAN rather than a generative model: image models redraw logos and "
                "lettering on the stands, and for a portfolio that is not acceptable. Every case page exists on both company "
                "domains, so visitors from ads never leave the domain they came to."]},
            {"t": "grid", "cols": 2, "items": [
                {"src": "site-company/tools", "cap": "Extra services as an accordion of tall cards."},
                {"src": "site-company/form", "cap": "The CRM form restyled to match the site; the same form works in the block and in the modal."},
            ]},
            {"t": "scroll", "src": "site-company/desktop-full", "cap": "Desktop, 1440 px."},
            {"t": "phones", "items": [{"src": "site-company/mobile-full", "cap": "Mobile, 390 px."}]},
        ],
    },
    {
        "slug": "site-two-storey",
        "title": "Two-storey stands landing page",
        "url": "https://expo.mir-ex.ru/vtoroy-etazh",
        "domain": "expo.mir-ex.ru/vtoroy-etazh",
        "summary": "A service landing page for two-storey exhibition stands: 27 projects, video cases and a lead form — shipped as two code blocks for Tilda.",
        "cover": "site-twofloor/hero",
        "tags": ["Landing page", "Motion", "Tilda + custom code"],
        "meta": [("Role", "Designer & front-end developer"), ("Client", "MIREX"), ("Year", "2026"), ("Stack", "HTML/CSS/JS in Tilda, Yandex Object Storage")],
        "blocks": [
            {"t": "text", "h": "Brief", "p": [
                "A landing page for ad traffic: people searching for a two-storey stand should see right away that the "
                "company builds them, see a lot of real examples and leave a request. Visually it follows the company's "
                "events deck — lowercase Affect headlines, Montserrat, green gradients and white cards."]},
            {"t": "browser", "src": "site-twofloor/hero", "url": "expo.mir-ex.ru/vtoroy-etazh", "cap": "Cover with a slow Ken Burns zoom and parallax on the photo."},
            {"t": "img", "src": "site-twofloor/about", "cap": "Numbers count up as they appear; client logos go from grey to colour on hover."},
            {"t": "text", "h": "Structure", "p": [
                "Cover → the company in numbers → why a second floor at all → 27 projects → video cases → form → "
                "a portfolio ticker → FAQ. The \"why\" block is the only dark one on the page: the brief asked to set it apart, "
                "and a cutaway of a real stand explains the zoning — exhibition downstairs, meeting room upstairs — better than a paragraph."]},
            {"t": "grid", "cols": 2, "items": [
                {"src": "site-twofloor/why", "cap": "\"Why a two-storey stand\": the cutaway shows both floors."},
                {"src": "site-twofloor/videos", "cap": "Video cases with a link to the company's video channel."},
            ]},
            {"t": "img", "src": "site-twofloor/cases", "cap": "The gallery opens a lightbox; nine projects first, the rest behind \"show more\"."},
            {"t": "text", "h": "Code", "p": [
                "The whole page is two HTML blocks in Tilda: styles in the first, markup and script in the second. All "
                "styles live under one prefix and the reset goes through :where(), so it has zero specificity and never "
                "fights Tilda's CSS. Images sit in object storage; the headline font is cut down to lowercase letters "
                "(an 11 KB WOFF2) and embedded right in the CSS, because the bucket couldn't serve fonts cross-origin.",
                "Motion is small and everywhere: reveal on scroll with IntersectionObserver, headlines appearing word by word, "
                "counters, tilt on gallery cards, a reading progress bar in the header. With JavaScript off or with "
                "reduced motion everything is simply visible — a failsafe removes the animation class if the script hasn't run in four seconds."]},
            {"t": "img", "src": "site-twofloor/form", "cap": "Form and the portfolio ticker that leads to the main site."},
            {"t": "scroll", "src": "site-twofloor/desktop-full", "cap": "Desktop, 1440 px."},
            {"t": "phones", "items": [{"src": "site-twofloor/mobile-full", "cap": "Mobile, 390 px."}]},
        ],
    },
    {
        "slug": "site-creative",
        "title": "Creative stands landing page + case pages",
        "url": "https://expo.mir-ex.ru/kreativnye-stendy",
        "domain": "expo.mir-ex.ru/kreativnye-stendy",
        "summary": "A landing page and nine case pages generated from one data file — the second landing turned into a reusable kit.",
        "cover": "site-creative/hero",
        "tags": ["Landing page", "Page generator", "Design system"],
        "meta": [("Role", "Designer & developer"), ("Client", "MIREX"), ("Year", "2026"), ("Stack", "Python, HTML/CSS/JS, Tilda")],
        "blocks": [
            {"t": "text", "h": "From one page to a kit", "p": [
                "The second landing page was the moment to stop copying the first. I pulled the two-storey page apart into "
                "a kit: a generator builds the landing and every case page from one file with the cases, a packer turns each "
                "page into blocks for Tilda, a script renders 1200×630 link previews in headless Chrome, and another one "
                "upscales photos ×2. The next landing is now a data change, not a redesign."]},
            {"t": "browser", "src": "site-creative/hero", "url": "expo.mir-ex.ru/kreativnye-stendy", "cap": "Cover of the creative stands landing."},
            {"t": "img", "src": "site-creative/cases", "cap": "Every card leads to a case page on the same domain."},
            {"t": "text", "h": "Case pages", "p": [
                "Each case has the same skeleton: breadcrumbs, a passport row (show, venue, area, year), task, solution and "
                "result, a photo grid with a lightbox, the video case, a dark \"next project\" block and the form. "
                "If a case only has photos, it stays a short photo case — no invented copy."]},
            {"t": "img", "src": "site-creative/case-page", "cap": "Case page: passport, task and solution, photo grid.", "crop": 0.9},
            {"t": "text", "h": "Rules written down", "p": [
                "The kit comes with its rules: green #066137 for actions and mint on dark, 56 px buttons with a 12 px radius, "
                "a 1240 px container, 120 px between sections (72 px on phones), non-breaking spaces after short prepositions "
                "and before dashes, text-wrap: pretty in paragraphs. They are documented next to the code, so anyone — or any "
                "agent — can build a page in the same style without guessing."]},
            {"t": "img", "src": "site-creative/videos", "cap": "Video cases block."},
            {"t": "scroll", "src": "site-creative/desktop-full", "cap": "Desktop, 1440 px."},
            {"t": "phones", "items": [{"src": "site-creative/mobile-full", "cap": "Mobile, 390 px."}]},
        ],
    },
    {
        "slug": "site-course",
        "title": "Online course landing page",
        "url": "https://xn----otbhfvi6f.xn--p1ai/onlajn_kurs_effektivnoe_uchastie_v_vystavkah",
        "domain": "мир-экс.рф/onlajn_kurs…",
        "summary": "A landing page for an online course on exhibiting at trade shows, built on the main site's own components.",
        "cover": "site-course/hero",
        "tags": ["Landing page", "Education", "Tilda + custom code"],
        "meta": [("Role", "Designer & front-end developer"), ("Client", "MIREX"), ("Year", "2026"), ("Stack", "Tilda, HTML/CSS")],
        "blocks": [
            {"t": "text", "h": "Brief", "p": [
                "The company launched a course by its expert on how to get real results from a trade show. The brief "
                "fixed the sections and the copy; my job was to make a long sales page that reads easily and looks like "
                "part of the main site, not a separate promo."]},
            {"t": "browser", "src": "site-course/hero", "url": "мир-экс.рф", "cap": "Cover: format and length of the course right under the buttons."},
            {"t": "text", "h": "Rhythm", "p": [
                "The page alternates light and green sections so the eye gets a break between dense parts: who the course "
                "is for, why it matters now (three big numbers on a gradient), benefits, the programme as a list of modules "
                "with the final project highlighted, outcomes, the expert, the form and FAQ."]},
            {"t": "img", "src": "site-course/audience", "cap": "Audience cards and the numbers that explain why it matters."},
            {"t": "grid", "cols": 2, "items": [
                {"src": "site-course/program", "cap": "Programme and learning outcomes.", "crop": 0.8},
                {"src": "site-course/expert", "cap": "Expert block, matching the seminar page.", "crop": 0.8},
            ]},
            {"t": "text", "h": "Rebuilt on the site's system", "p": [
                "The first version was assembled from Tilda's generated blocks. It looked fine, but it didn't share anything "
                "with the rest of the site. I rebuilt it the way the main site is built: the shared header and overlay blocks, "
                "plus page blocks that contain only markup on the site's classes. The page dropped from about 116 KB of block "
                "code to about 20 KB, and it now changes together with the rest of the site."]},
            {"t": "img", "src": "site-course/form-faq", "cap": "The site's standard form and FAQ."},
            {"t": "scroll", "src": "site-course/desktop-full", "cap": "Desktop, 1440 px."},
            {"t": "phones", "items": [{"src": "site-course/mobile-full", "cap": "Mobile, 390 px."}]},
        ],
    },
    {
        "slug": "site-video",
        "title": "AI fly-through generator",
        "url": "https://video.mirex.site",
        "domain": "video.mirex.site",
        "summary": "An internal web app: upload the first and the last frame of a stand and get a smooth camera fly-through in about five minutes.",
        "cover": "site-video/app-frames",
        "cover_crop": "top",
        "tags": ["Web app", "AI video", "Full-stack"],
        "meta": [("Role", "Designer & full-stack developer"), ("Client", "MIREX, internal"), ("Year", "2026"), ("Stack", "Tailwind, Supabase, Yandex Cloud Functions, ffmpeg")],
        "blocks": [
            {"t": "text", "h": "Idea", "p": [
                "Designers needed short videos of stands for social media and proposals, and making them by hand took hours. "
                "The tool asks for two images — where the camera starts and where it stops — and a video model draws the "
                "camera move between them. Inside screens show a demo account."]},
            {"t": "browser", "src": "site-video/login", "url": "video.mirex.site", "cap": "Login. Miron, the company mascot, peeks over the card — an animated video with transparency."},
            {"t": "text", "h": "Interface", "p": [
                "One screen, one action. Two drop zones say in plain words what each frame is for, the button is the only "
                "green thing on the panel, and history sits right below. A pill shows how many generations the team has left, "
                "so nobody discovers an empty balance by a failed run. I tried three layouts in the style of the main site; "
                "the team picked the one with a blurred hall photo and the panel overlapping it."]},
            {"t": "img", "src": "site-video/app-frames", "cap": "Both frames uploaded; the history below is empty in the demo account."},
            {"t": "phones", "items": [
                {"src": "site-video/login-mobile", "cap": "Login on a phone."},
                {"src": "site-video/app-mobile", "cap": "The main screen on a phone."},
            ]},
            {"t": "text", "h": "Under the hood", "p": [
                "It started as an n8n workflow; after the server was hit by an attack I moved everything into one Yandex Cloud "
                "Function. Finished videos go to object storage with a 14-day lifecycle — the model provider's temporary links "
                "sat behind a CDN that crawled for users in Russia. A timer function runs every minute, finishes generations "
                "whose callback never arrived and falls back to the next model in a chain if one fails.",
                "The current model eases in and out and adds a soundtrack. Instead of paying for a pricier model, I wrote "
                "ffmpeg post-processing: it strips the audio and re-times frames by accumulated motion, so the camera moves "
                "at an even speed — the start and end went from about 0.3 to 0.9 of the middle speed."]},
            {"t": "text", "h": "Accounts, admin, speed", "p": [
                "Sign-in moved from a hard-coded PIN to Supabase Auth with roles; admins invite people by email and set no "
                "passwords. The admin panel shows the provider balance, median and 90th-percentile wait times and a 30-day chart, "
                "and problem reports land in Telegram via GitHub Actions.",
                "The history used to load 24 videos at once. Now each card shows a cached JPEG poster and plays the video "
                "only on hover: on a 20 Mbit/s connection the page went from 72.6 MB to 4.3 MB."]},
            {"t": "img", "src": "site-video/app-empty", "cap": "Empty state with Miron."},
        ],
    },
]

# Block types: text, img, grid (cols, items), scroll (long page in a frame), phones (narrow scroll frames)
CASES = [
    {
        "slug": "design-system",
        "title": "MIREX Web Design System",
        "summary": "A token-driven design system for a B2B website: one set of components, light and dark themes.",
        "cover": "design-system/cover",
        "cover_crop": "left",
        "tags": ["Design system", "Figma variables", "Web"],
        "meta": [("Role", "Sole designer"), ("Client", "MIREX"), ("Year", "2026"), ("Tools", "Figma, CSS")],
        "blocks": [
            {"t": "text", "h": "Context", "p": [
                "MIREX builds exhibition stands. Its print and social work already had a recognisable look, "
                "but the website had nothing to stand on: no tokens, no components, no rules. The team liked a "
                "series of greeting cards I had made, so the brief was simple: the same visual language, "
                "without the holiday theme, as a system the website can be built from."]},
            {"t": "img", "src": "design-system/cover", "cap": "File cover. Pages: Foundations, Tone of voice, Brand, Icons, Controls, Content, Layout, Pages."},
            {"t": "text", "h": "Foundations", "p": [
                "82 variables in four collections. Primitive palettes (green 50–950, neutrals, red, amber) are never "
                "used directly — components only reference 25 semantic colour tokens such as bg/surface, "
                "text/brand or action/primary-hover.",
                "Each semantic token has a Light and a Dark mode. Switching the mode on a parent frame re-themes a "
                "whole page, so there is not a single duplicated component for dark mode. Spacing runs on a 4 px "
                "scale (4–128), radii from 0 to pill, and 13 text styles pair Affect for headlines with Montserrat "
                "for everything else."]},
            {"t": "img", "src": "design-system/palette", "cap": "Primitive palettes. Components never reference these directly."},
            {"t": "grid", "cols": 2, "items": [
                {"src": "design-system/tokens", "cap": "Semantic tokens with their CSS names."},
                {"src": "design-system/type", "cap": "Type scale: Affect for headlines, Montserrat for text and UI."},
            ]},
            {"t": "text", "h": "Components", "p": [
                "Buttons come in five variants — Primary, Secondary, Ghost, Link and Glass — three sizes and six "
                "states, including focus and loading: 90 variants with label and icon exposed as properties. Icon "
                "buttons, inputs, tags, cards, header, hero, CTA banner and footer are built the same way, and the "
                "example pages are assembled only from these parts."]},
            {"t": "img", "src": "design-system/buttons", "cap": "The full button matrix in both themes — same components, different variable mode."},
            {"t": "text", "h": "Brand pattern", "p": [
                "The brand's arc pattern used to end in a dense block with a hard diagonal cut. I regenerated the "
                "geometry with code from a single Bézier spine and wrote usage rules: the arc always runs off the "
                "edge of a block, its ends are never visible, and a page uses it at most twice."]},
            {"t": "img", "src": "design-system/arc-usage", "cap": "Arc usage: in a corner, behind a dark block, next to a key number."},
            {"t": "text", "h": "Handoff", "p": [
                "Every variable carries a CSS code-syntax name, and the tokens are exported as a tokens.css file "
                "with the same names — light theme in :root, dark under [data-theme=\"dark\"]. Developers read "
                "var(--color-action-primary) in Figma and type the same thing in code."]},
        ],
    },
    {
        "slug": "website",
        "title": "mir-ex.ru homepage redesign",
        "summary": "Three art directions for a B2B homepage; the chosen one taken to a full desktop page and a 390 px mobile version.",
        "cover": "website/bento",
        "cover_crop": "top",
        "tags": ["Web design", "Art direction", "Responsive"],
        "meta": [("Role", "Lead designer"), ("Client", "MIREX"), ("Year", "2026"), ("Built with", "MIREX Web Design System")],
        "blocks": [
            {"t": "text", "h": "Brief", "p": [
                "The company asked for a homepage that feels more modern and more like them. Instead of one "
                "mock-up I proposed three clearly different directions, all built from the same design system "
                "components, so the choice was about tone and structure, not about buttons."]},
            {"t": "grid", "cols": 2, "items": [
                {"src": "website/bento", "cap": "B · Bento — everything is a tile; a quick stand-cost calculator sits in the first screen.", "crop": 1.25},
                {"src": "website/cinema", "cap": "C · Cinema — dark and immersive: full-bleed photography, big type, almost no frames.", "crop": 1.25},
            ]},
            {"t": "text", "h": "Direction A · Architectural bureau", "p": [
                "The direction the team chose treats the site like an architect's portfolio: a light editorial "
                "layout, hairline rules, dimension lines drawn over photos, an index-style list of services with "
                "hover previews and an editorial grid of projects.",
                "I developed it into a complete page of 17 blocks — from the announcement bar and hero through "
                "numbers, clients, services and formats to the final CTA and footer — and adapted every block "
                "for a 390 px mobile layout. Scroll inside the frames to see the full pages."]},
            {"t": "scroll", "src": "website/desktop-full", "cap": "Desktop, 1440 px."},
            {"t": "phones", "items": [{"src": "website/mobile-full", "cap": "Mobile, 390 px."}]},
        ],
    },
    {
        "slug": "design-hub",
        "title": "Design Hub",
        "summary": "An internal portal where designers and managers find logos, templates, decks and brand rules in seconds.",
        "cover": "design-hub/home",
        "tags": ["Product design", "Internal tool", "Next.js"],
        "meta": [("Role", "Designer & developer"), ("Client", "MIREX"), ("Year", "2026"), ("Stack", "Next.js, Yandex Cloud")],
        "blocks": [
            {"t": "text", "h": "Problem", "p": [
                "Brand files lived in chats, shared folders and people's downloads. Every new deck started with "
                "\"where is the latest logo?\" and the answer was often an outdated PNG."]},
            {"t": "img", "src": "design-hub/home", "cap": "Home: search first, then sections and recently added files."},
            {"t": "text", "h": "Solution", "p": [
                "One portal with one search. Assets show a live preview and copy or download in one click; "
                "company materials are grouped by purpose — presentations, social templates, documents; the brand "
                "rules are a readable page instead of a PDF nobody opens."]},
            {"t": "grid", "cols": 2, "items": [
                {"src": "design-hub/search", "cap": "Global search across files and pages."},
                {"src": "design-hub/assets", "cap": "Asset library with filters by type."},
                {"src": "design-hub/company", "cap": "Company materials, ready to download."},
                {"src": "design-hub/rules", "cap": "Brand guidelines as a web page."},
            ]},
            {"t": "text", "h": "Shipping it", "p": [
                "I designed the interface and built the app myself: Next.js in a serverless container on Yandex "
                "Cloud, with an admin area for adding files and automatic deploys from GitHub. To get people to "
                "actually use it, I also produced a short animated walkthrough of the main scenarios."]},
            {"t": "grid", "cols": 3, "items": [
                {"src": "design-hub/mobile", "cap": "Mobile layout."},
            ]},
        ],
    },
    {
        "slug": "proposal-platform",
        "title": "Proposal landing platform",
        "summary": "A service that turns a sales proposal into a personal web page for every client — editor, landing and dashboard.",
        "cover": "proposal-platform/hero-dark",
        "tags": ["Product design", "SaaS", "Prototype"],
        "meta": [("Role", "Product designer"), ("Client", "MIREX"), ("Year", "2026"), ("Stage", "Spec + clickable prototype")],
        "blocks": [
            {"t": "text", "h": "Idea", "p": [
                "Stand proposals were sent as heavy PDFs: no way to know if the client opened them, and every "
                "change meant a new file. The platform gives each client a personal landing page — renders of "
                "their future stand, project stages, estimate and a direct line to the manager. Client names "
                "in the screens are fictional."]},
            {"t": "img", "src": "proposal-platform/hero-dark", "cap": "Client landing: the stand, the show dates and the manager one tap away."},
            {"t": "img", "src": "proposal-platform/gallery-dark", "cap": "Stand gallery, the four goals the stand works on, and a fly-through video."},
            {"t": "img", "src": "proposal-platform/stages-dark", "cap": "\"From design to show day\": the six stages of the project."},
            {"t": "text", "h": "For managers", "p": [
                "Managers fill a form-based editor with a live preview next to it. The editor warns about what is "
                "still missing before publishing, and the dashboard shows every proposal with its status and views."]},
            {"t": "grid", "cols": 2, "items": [
                {"src": "proposal-platform/editor-light", "cap": "Editor with live preview."},
                {"src": "proposal-platform/dashboard-dark", "cap": "\"My proposals\" dashboard."},
            ]},
            {"t": "text", "h": "Status", "p": [
                "I wrote the product spec together with the client, then built a clickable prototype in "
                "Next.js so the team could test real flows before development."]},
        ],
    },
    {
        "slug": "presentations",
        "title": "Sales presentation system",
        "summary": "A 62-slide company deck and a 19-slide proposal template, rebuilt in Figma Slides on one shared grid.",
        "cover": "presentations/company-01",
        "tags": ["Presentations", "Figma Slides", "Layout systems"],
        "meta": [("Role", "Designer"), ("Client", "MIREX"), ("Year", "2026"), ("Tools", "Figma Slides, PowerPoint")],
        "blocks": [
            {"t": "text", "h": "Context", "p": [
                "Sales used a long PowerPoint deck that had grown slide by slide. I rebuilt it in Figma Slides "
                "against one reference style: 1920×1080, 80 px margins, three 520 px columns, a fixed header "
                "(eyebrow, two-colour headline, rule) and a footer with page number."]},
            {"t": "grid", "cols": 2, "items": [
                {"src": "presentations/company-01"}, {"src": "presentations/company-04"},
                {"src": "presentations/company-05"}, {"src": "presentations/company-07"},
            ]},
            {"t": "text", "h": "51 case slides that don't look the same", "p": [
                "Most of the deck is a portfolio of 51 stands. Four photo layouts — two equal photos, narrow + "
                "wide, wide + narrow, one panorama — alternate through the deck, picked per case by how many good "
                "photos it had. Section dividers group the stands by size."]},
            {"t": "grid", "cols": 2, "items": [
                {"src": "presentations/company-14"}, {"src": "presentations/company-24"},
                {"src": "presentations/company-39"}, {"src": "presentations/company-51"},
            ]},
            {"t": "text", "h": "Proposal template", "p": [
                "The 19-slide proposal is a template managers fill in themselves. Image placeholders show the "
                "exact size they need, the \"how we work\" chapter uses tab navigation across eight slides, and "
                "full-bleed render slides ship with two overlay versions — for light and for dark renders. "
                "The template is also delivered as an editable PowerPoint file."]},
            {"t": "grid", "cols": 2, "items": [
                {"src": "presentations/kp-01"}, {"src": "presentations/kp-02"},
                {"src": "presentations/kp-09"}, {"src": "presentations/kp-12"},
            ]},
        ],
    },
    {
        "slug": "social",
        "title": "Social media campaigns",
        "summary": "Seminar launch across Instagram, stories, Telegram and email, plus a monthly exhibitions carousel.",
        "cover": "social/expo-01",
        "tags": ["Social media", "Campaign", "AI-assisted imagery"],
        "meta": [("Role", "Designer"), ("Client", "MIREX"), ("Year", "2026"), ("Formats", "4:5, 9:16, 1:1, email")],
        "blocks": [
            {"t": "text", "h": "Seminar launch", "p": [
                "An online seminar on exhibiting at medical trade shows needed a full announcement pack: an "
                "Instagram carousel, stories, Telegram squares and email banners. Each format got its own grid "
                "and safe zones, but the same typography, speaker photo and decor, so the campaign reads as one "
                "voice wherever people meet it. Texts follow the client's brief word for word."]},
            {"t": "grid", "cols": 4, "items": [
                {"src": "social/seminar-post-1"}, {"src": "social/seminar-post-2"},
                {"src": "social/seminar-post-3"}, {"src": "social/seminar-post-4"},
            ]},
            {"t": "grid", "cols": 4, "items": [
                {"src": "social/seminar-story-1"}, {"src": "social/seminar-story-2"},
                {"src": "social/seminar-story-3"}, {"src": "social/seminar-story-4"},
            ]},
            {"t": "img", "src": "social/seminar-mail", "cap": "Email banner."},
            {"t": "text", "h": "Exhibitions of the month", "p": [
                "A recurring carousel: one slide per trade show with dates, venue and the show's own logo, "
                "taken from its official site and cleaned up. The cover and the final slide use 3D glass objects "
                "for each industry — generated with an image model, art-directed over several rounds and composed "
                "in Figma. Two earlier cover ideas were rejected along the way."]},
            {"t": "grid", "cols": 5, "items": [{"src": f"social/expo-{i:02d}"} for i in range(1, 11)]},
        ],
    },
    {
        "slug": "stickers",
        "title": "Miron — mascot and sticker pack",
        "summary": "A beaver mascot for MIREX: 39 Telegram stickers, 36 status and reaction emoji, 20 web illustrations and an animated version inside the company's tools.",
        "cover": "stickers/cover",
        "tags": ["Character design", "Illustration", "AI-assisted imagery"],
        "meta": [("Role", "Designer & art director"), ("Client", "MIREX"), ("Year", "2026"), ("Output", "Stickers 512 px, emoji 100 px, PNG/WebP")],
        "blocks": [
            {"t": "text", "h": "Character", "p": [
                "Miron is a chibi beaver in a white hard hat and a green overall — the company builds stands, and beavers "
                "build too. On the chest he wears only the ring sign from the logo: the brand guide allows it as the secondary "
                "mark for small formats, and letters would turn to mush at sticker size.",
                "The stickers are sent by office staff, not by the builders, so the scenes are about office life: deadlines, "
                "approvals, calls, coffee, lunch and Friday."]},
            {"t": "img", "src": "stickers/cover", "cap": "Pack cover."},
            {"t": "grid", "cols": 2, "items": [
                {"src": "stickers/concept-a", "cap": "Concept A — classic, bold outline. Chosen."},
                {"src": "stickers/concept-b", "cap": "Concept B — flat and minimal."},
            ]},
            {"t": "text", "h": "Simpler on purpose", "p": [
                "In the final reference sheet the overall lost its stitching, pockets and seams. Image models redraw small "
                "details differently every time, and on 39 stickers that becomes visible noise; fewer details means a "
                "character that stays the same."]},
            {"t": "img", "src": "stickers/character-sheet", "cap": "Reference sheet: turnaround, six emotions, palette."},
            {"t": "text", "h": "Production", "p": [
                "Every sticker is a separate request: the reference sheet, the logo sign, a master prompt from the character "
                "bible and one scene. Every eight images I started a fresh chat with the reference to stop the character "
                "drifting. When a third paw appeared twice, an explicit anatomy line went into the master prompt — after that "
                "it didn't happen again, and the three broken stickers were redrawn.",
                "A Python script does the rest: trims the image, adds the white outline and a soft shadow and exports PNG "
                "and WebP at 512 px for stickers or 100 px for emoji. The whole pack is laid out in Figma, ready for the Telegram bots."]},
            {"t": "img", "src": "stickers/stickers", "cap": "39 stickers."},
            {"t": "img", "src": "stickers/emoji", "cap": "16 status emoji: in the office, at a show, on a call, on holiday, do not disturb…"},
            {"t": "img", "src": "stickers/reactions", "cap": "20 reaction emoji."},
            {"t": "text", "h": "In the product", "p": [
                "Twenty web illustrations cover the states every tool has: 404 and 500, maintenance, empty lists, success, "
                "error, offline, upload. On the fly-through generator Miron peeks over the login card. That clip was made "
                "with a video model on a chroma-key background, keyed into transparency and encoded twice — VP9 with alpha "
                "for Chrome and Firefox, HEVC with alpha for Safari, with premultiplied colour so Safari shows no halo."]},
            {"t": "img", "src": "stickers/web-illustrations", "cap": "Web illustrations for empty, error and success states."},
        ],
    },
    {
        "slug": "print",
        "title": "New Year cards",
        "summary": "Branded New Year cards, chosen from 23 concepts over six rounds.",
        "cover": "print/ny-tree",
        "cover_crop": "top",
        "tags": ["Print", "Illustration", "AI-assisted imagery"],
        "meta": [("Role", "Designer"), ("Client", "MIREX"), ("Year", "2026"), ("Output", "Print-ready PDF, 90×90 mm")],
        "blocks": [
            {"t": "text", "h": "New Year cards", "p": [
                "Six rounds and 23 concepts — frosted-glass scenes, flat illustration drawn in Figma, ring and "
                "garland variations — until the client picked three. The brand arc pattern became the decoration "
                "on the baubles and the tree. Scenes are AI-generated; I extended the top of each scene for "
                "headline space and prepared files with 3 mm bleed."]},
            {"t": "grid", "cols": 3, "items": [
                {"src": "print/ny-baubles"}, {"src": "print/ny-tree"}, {"src": "print/ny-snowflake"},
            ]},
        ],
    },
    {
        "slug": "koko",
        "title": "KoKo — sign language app",
        "summary": "My iOS app for learning Russian Sign Language: a mascot, an illustrated alphabet and on-device gesture recognition.",
        "cover": "koko/cover",
        "tags": ["iOS app", "Illustration", "Swift"],
        "meta": [("Role", "Designer & developer"), ("Client", "Own product"), ("Year", "2026"), ("Stack", "Swift, SwiftUI, Vision, Create ML")],
        "blocks": [
            {"t": "text", "h": "Idea", "p": [
                "KoKo is my Duolingo-style iOS app for Russian Sign Language. Instead of watching videos, you "
                "sign in front of the camera and the app checks the hand shape on device, with Vision and a "
                "Create ML model. Lessons are led by Koko, a monkey in a blue hoodie.",
                "That meant every letter of the fingerspelling alphabet had to be drawn with the mascot — and "
                "the hand shapes had to be correct, not just cute."]},
            {"t": "img", "src": "koko/concept", "cap": "Character sheet: turnaround, palette, details and emotions."},
            {"t": "grid", "cols": 6, "items": [{"src": f"koko/letter-{c}"} for c in ("a", "v", "l", "o", "p", "u")]},
            {"t": "text", "h": "Process", "p": [
                "33 letters; the nine that involve movement get start, end and path frames, 51 images in total, "
                "plus a second set of 42 hand-only images. Images were generated with a strict reference sheet "
                "to keep the character consistent, then cleaned by a Python pipeline: background removal, "
                "artifact clean-up, resizing. Letters where the model kept getting the gesture wrong were "
                "flagged for manual review instead of being shipped."]},
            {"t": "img", "src": "koko/letters-grid", "cap": "The full letter set, А to Я, with start and end frames for moving letters."},
            {"t": "img", "src": "koko/hands-grid", "cap": "Hand-only set for exercises."},
            {"t": "text", "h": "Code", "p": [
                "The app is written in Swift and SwiftUI. Source: github.com/rockstaneverdie/koko-sign-app."]},
        ],
    },
]

SIDE = [
    {
        "title": "Audit — product identity",
        "text": "Identity for an AI service that checks accounting reports: three logo concepts, a walnut-and-brass palette, and a serif + sans type pairing tested on real UI.",
        "img": "audit-identity/logo-concepts",
    },
    {
        "title": "WhatchaSay?",
        "text": "My Firefox extension: a karaoke-style subtitle panel over any video, with AI that explains slang and references in the context of the scene. Brand, UI and code.",
        "img": "whatchasay/preview",
        "link": ("GitHub", "https://github.com/rockstaneverdie/whatchasay"),
    },
]
