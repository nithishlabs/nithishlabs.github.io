export interface PackageEntry {
  slug: 'atum-ui' | 'atum-icons' | 'atum-localization';
  name: string;
  npmName: string;
  version: string;
  tagline: string;
  installCmd: string;
  npmUrl: string;
  showcaseUrl?: string;
  showcaseLabel?: string;
  route: string;
  visibilityNote: string;
  summary: string;
  highlights: string[];
  architecture: { title: string; body: string }[];
  tradeoffs: string[];
  companionTool?: {
    name: string;
    npmUrl: string;
    version: string;
    description: string;
  };
  futureDirection?: {
    name: string;
    stack: string[];
    description: string;
  };
}

export const PACKAGES: PackageEntry[] = [
  {
    slug: 'atum-ui',
    name: 'AtumUI',
    npmName: '@nithish_atum/atumui',
    version: '1.0.0',
    tagline: 'React design system: layout primitives, form & feedback components.',
    installCmd: 'npm install @nithish_atum/atumui',
    npmUrl: 'https://www.npmjs.com/package/@nithish_atum/atumui',
    showcaseUrl: 'https://atumui.netlify.app/',
    showcaseLabel: 'Live Showcase (Netlify)',
    route: '/packages/atum-ui',
    visibilityNote: 'Source repository is private. Public distribution via npm and the live showcase only.',
    summary:
      'AtumUI is a published npm React design system providing reusable layout primitives, form controls, and feedback components built for Next.js, Vite, and Webpack applications.',
    highlights: [
      'Typed layout primitives (Box, Flex, Grid) alongside composable form and feedback components.',
      'Framework-agnostic React output compatible with Next.js, Vite, and Webpack.',
      'Focused surface area so teams can adopt primitives incrementally alongside existing UI kits.',
      'Interactive component preview and prop documentation hosted on Netlify.',
    ],
    architecture: [
      {
        title: 'Primitive-First Composition',
        body: 'Built around low-level structural components that compose cleanly rather than locking consumers into heavy opinionated page templates.',
      },
      {
        title: 'Cross-Bundler Compatibility',
        body: 'Verified against ESM and CJS consumption patterns used across enterprise Vite, Webpack, and Next.js codebases.',
      },
      {
        title: 'Incremental Adoption',
        body: 'Designed to sit alongside Tailwind CSS, Ant Design, or custom CSS without global resets colliding with host applications.',
      },
    ],
    tradeoffs: [
      'Intentionally keeps a lean primitive set instead of replicating every widget in Ant Design or Material UI.',
      'Private source repository means consumers inspect API behavior through the published package types and the Netlify showcase.',
    ],
  },
  {
    slug: 'atum-icons',
    name: 'atum-icons',
    npmName: 'atum-icons',
    version: '2.0.11',
    tagline: 'SVG icon library across 6 variants (Linear, Outline, Bold, Bulk, Broken, Twotone).',
    installCmd: 'npm install atum-icons',
    npmUrl: 'https://www.npmjs.com/package/atum-icons',
    showcaseUrl: 'https://atumicons.netlify.app/icons',
    showcaseLabel: 'Live Showcase (Netlify)',
    route: '/packages/atum-icons',
    visibilityNote: 'Source repository is private. Public distribution via npm and the live showcase only.',
    summary:
      'A scalable SVG-based React icon library crafted in Figma and compiled via an automated Figma-to-React SVGO/SVGR build pipeline, shipping 850+ tree-shakeable icon components across 6 variants: Linear, Outline, Bold, Bulk, Broken, and Twotone.',
    highlights: [
      '850+ individual tree-shakeable React icon components.',
      '6 consistent visual variants: Linear, Outline, Bold, Bulk, Broken, and Twotone.',
      '60+ weekly npm downloads across independent and team projects.',
      'Automated Figma-to-React SVG optimization and TSX/JSX generation via SVGO + SVGR (@nithish_atum/svg2react).',
    ],
    companionTool: {
      name: '@nithish_atum/svg2react',
      npmUrl: 'https://www.npmjs.com/package/@nithish_atum/svg2react',
      version: '1.0.2',
      description: 'Published CLI tool converting raw SVG assets into clean JSX/TSX React icon components using SVGO and SVGR.',
    },
    architecture: [
      {
        title: 'Automated Figma-to-React Pipeline',
        body: 'Raw SVG exports run through optimization (SVGO) and component compilation (SVGR) so stroke attributes, viewBoxes, and accessibility defaults remain uniform across 850+ assets.',
      },
      {
        title: 'Tree-Shakeable Module Output',
        body: 'Named component exports ensure bundlers include only the specific icons imported by a route rather than pulling in the entire sprite sheet.',
      },
      {
        title: 'Variant Discipline',
        body: 'Six parallel variants share uniform grid dimensions so swapping icon weight or state does not introduce layout shift (CLS).',
      },
    ],
    tradeoffs: [
      'Maintaining 6 variants multiplies QA checks during icon updates, mitigated by the automated svg2react CLI pass.',
      'Source repository remains private; consumers install directly from the published npm artifact.',
    ],
  },
  {
    slug: 'atum-localization',
    name: 'atum-localization',
    npmName: 'atum-localization',
    version: '1.0.3',
    tagline: 'Zero-dependency runtime React i18n (useSyncExternalStore) + StringShift direction.',
    installCmd: 'npm install atum-localization',
    npmUrl: 'https://www.npmjs.com/package/atum-localization',
    showcaseUrl: 'https://atum-localization.github.io/',
    showcaseLabel: 'Live Showcase & Docs',
    route: '/packages/atum-localization',
    visibilityNote: 'Source repository is private. Public distribution via npm and live showcase only.',
    summary:
      'A lightweight, zero-dependency React localization library deployed in production enterprise React applications. Built on React’s useSyncExternalStore for tear-free runtime language switching, fallback locales, and strict TypeScript key inference.',
    highlights: [
      'Zero runtime dependencies — keeps application bundles lean.',
      'Built on useSyncExternalStore for concurrent-safe runtime locale switching.',
      'Automatic fallback locale resolution when nested translation keys are missing.',
      'Full TypeScript key inference so invalid translation paths fail at compile time.',
    ],
    futureDirection: {
      name: 'Atum Cloud (StringShift)',
      stack: ['Supabase', 'GitHub Actions', 'TypeScript', 'JSON Locale Artifacts'],
      description:
        'Planned companion control plane architecture: translators manage locale keys in a Supabase-backed workspace while GitHub Actions validates schema parity and publishes versioned locale bundles automatically.',
    },
    architecture: [
      {
        title: 'External Store Synchronization',
        body: 'Subscribing via useSyncExternalStore avoids prop drilling and unnecessary parent subtree re-renders when switching locales at runtime.',
      },
      {
        title: 'Compile-Time Key Safety',
        body: 'Recursive template-literal TypeScript inference validates translation keys directly from the source locale object—eliminating silent missing-string regressions in enterprise forms.',
      },
      {
        title: 'Deterministic Fallbacks',
        body: 'If a regional locale lacks a key, lookup resolves cleanly to the configured fallback locale before surfacing the key identifier.',
      },
    ],
    tradeoffs: [
      'Deliberately skips heavy ICU plural/compiler bundles to stay zero-dependency and fast in production enterprise React apps.',
      'Collaborative translation workflows are decoupled into the separate Atum Cloud (StringShift) architecture direction rather than bloating the core runtime.',
    ],
  },
];
