# Nathan Portfolio rebuild plan

## Product and design direction

Rebuild the portfolio as a React application using the Next.js App Router, TypeScript, and Tailwind CSS. Preserve the existing content and eight routes, and add a Services page at `/services/`. The main experience remains a personal portfolio for Selected Works, Ahadu Labs, Knowledge Frontier, About, Services, and Contact; the case-study and article template routes remain available as non-indexable drafts.

The visual system combines editorial hierarchy and contrast from the supplied Lando Norris reference with restrained spatial depth from Igloo, purposeful kinetic motion informed by Anime.js, and tactile interaction details inspired by Onyx JJ. Use deep graphite surfaces (`#08090A`, `#111214`), warm white type, and electric lime (`#C8FF00`) for active and primary states. Use Space Grotesk for display type and JetBrains Mono for compact technical metadata. Add sparse telemetry labels, thin grid lines, and a small number of crisp offset-shadow accents. Keep the interface legible, not ornamental.

## Component selection and motion

Use Unlumen UI’s documented free Hover Feature Cards and Motion Navigation Menu patterns for card reveals and the moving active navigation cue. Skip its full liquid background shader because the site already has a custom Three.js hero and the Unlumen docs note the shader’s bundle and mobile-GPU cost. Use Magic UI’s Animated List and Animated Theme Toggler patterns for the Thinking list and a controlled light/dark theme. Use SmoothUI’s Magnetic Button and Reveal Text patterns for low-amplitude mouse-only button movement and concise title reveals. Use Neobrutalism’s bold card borders and hard offset shadows as structural accents, not as a replacement for the dark design direction. Use Anime.js for the homepage character-scramble text reveal. Keep component libraries in distinct roles and adapt source patterns instead of importing unrelated templates. The detailed source links and license notes are in `docs/ui-source-notes.md`.

## Implementation approach

Use Next.js static export so the app remains compatible with the current static Webdev hosting configuration. Build to `out/` and run Next dev server on the existing Preview port. Use Tailwind CSS v4 and shared CSS variables for design tokens. Use React Three Fiber with Three.js for the hero stage, Framer Motion for component entrance/state transitions, Lenis for restrained scrolling, and Lucide React for interface icons.

The Home hero contains an interactive scroll- and pointer-responsive shader orb behind crisp DOM content. Cap device pixel ratio, avoid heavy post-processing, pause rendering off-screen, provide a static fallback, and honor reduced-motion preferences. Keep all links, headings, lists, and controls semantic and keyboard-accessible. Lenis is disabled for reduced-motion settings. Preserve native scrolling behavior and never gate content on the animation.

The routes are `/`, `/work/`, `/work/case-study/`, `/ahadu-labs/`, `/thinking/`, `/thinking/article/`, `/about/`, `/contact/`, and `/services/`. Keep the HTML route manifest synchronized with every route. Use route-specific metadata. The case-study and article templates stay excluded from search indexing until Nathan supplies approved content.

Keep all claims consistent with Nathan’s supplied profile and project notes. Do not invent project functions, relationships, status, outcomes, credentials, or private details. Use the email address he supplied for contact.

## Project structure

- `app/`: Next.js route segments, shared layout, route metadata, and global Tailwind/CSS styles.
- `components/`: shared header/footer, theme and scroll providers, motion wrappers, project cards, and the lazy client-only 3D hero stage.
- `lib/`: shared navigation and portfolio content data.
- `public/`: favicon, robots directives, route manifest, and approved static assets.
- `docs/`: component-source selections and license notes.
- `out/`: generated static export; never edit generated files by hand.

## Delivery constraints

Keep the existing project, repository, and Preview port 3000. Do not publish the site as part of this rebuild. Save the finished work as a checkpoint on `origin/main` after the app and routes are confirmed.


## Nathan’s latest portfolio updates

- Remove the duplicate row of five text links above the shared footer Dock while retaining Dock navigation.
- Preserve the About page’s “Build. Learn. Make it useful.” direction and original supporting paragraphs and exploratory areas, alongside the six confirmed roles.
- Show GitHub’s real public contribution calendar below the Developer activity / GitHub profile block; do not synthesize activity. If GitHub’s public page is unavailable, show a direct link rather than fabricated graph data.
- Place verified Ahadu Labs and N AI + Web3 Lab organization avatars with their supplied X and GitHub links in context on Ahadu Labs and Knowledge Frontier.
- Add Nathan’s supplied X, Reddit, and Telegram accounts to Contact and About. Restore the distinct smooth cursor treatment on About while retaining the existing cursor elsewhere.
- Validate all routes, mobile layout, production build, and publish only the approved checkpoint.

## Homepage startup resilience

The Three.js hero is progressive enhancement: detect WebGL capability before mounting its renderer, catch renderer construction failures, and retain an animated CSS-only orb when GPU contexts are unavailable. Disable that motion for reduced-motion users.

## Current request: work, services, contact, and identity

Use Nathan's supplied copy for the homepage hero, and apply an accessible, reduced-motion-aware, word-stagger reveal animation. Replace visible Nath branding with Nathan. Add Automation, Autonomous Software, and Robotics Engineering to the Knowledge Frontier and homepage interest links; use `nathan.daniel.tech@gmail.com` on Contact; create and link the Services page with the listed full-stack, AI/agentic, ERP, enterprise, integration, UI/UX, and consulting offerings.

Update the Selected Works landing copy and include Ahadu Labs, VION Protocol, BuNat, and NexusX with only the descriptions supplied. Use the Ahadu Labs and BuNat images received so far. Await the VION image (and any additional project artwork) rather than treating generic imagery as a confirmed brand asset.
