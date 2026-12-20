export type ProjectCategory =
  | 'All'
  | 'Enterprise DMS/ETL'
  | 'Enterprise / ERP'
  | 'Mobile / ERP'
  | 'npm Libraries';

export type CaseStudySlug =
  | 'contentverse-dms'
  | 'cvinsight'
  | 'xpert-etl'
  | 'wms-kubota-escorts-tpi'
  | 'precot-sfda'
  | 'dealer-portal-pro'
  | 'barcode-qr-erp';

export interface ProjectSummary {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  route: string;
  summary: string;
  stack: string[];
  metric?: string;
  featured: boolean;
}

export interface CaseStudyModule {
  id: string;
  name: string;
  role: string;
  description: string;
  stack: string[];
}

export interface CaseStudySection {
  eyebrow: string;
  title: string;
  description: string;
}

export interface CaseStudyDetail {
  slug: CaseStudySlug;
  eyebrow: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  summary: string;
  stats: { label: string; value: string }[];
  stack: string[];
  modulesTitle?: string;
  modulesSubtitle?: string;
  modules?: CaseStudyModule[];
  breakdownTitle: string;
  breakdown: CaseStudySection[];
  tradeoffs: { question: string; answer: string }[];
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Enterprise DMS/ETL',
  'Enterprise / ERP',
  'Mobile / ERP',
  'npm Libraries',
];

export const PROJECTS: ProjectSummary[] = [
  {
    id: 'contentverse-dms',
    title: 'Contentverse Lite / DMS',
    subtitle: 'Computhink · Enterprise Content Management',
    category: 'Enterprise DMS/ETL',
    year: '2022 – Present',
    route: '/projects/contentverse-dms',
    summary:
      'Enterprise content management platform for Computhink. Migrated legacy Java, jQuery, and JSP surfaces to React, TypeScript, Redux Toolkit, and TanStack Query with Syncfusion and LEADTOOLS viewers.',
    stack: ['React', 'TypeScript', 'Redux Toolkit', 'TanStack Query', 'Syncfusion', 'LEADTOOLS', 'Ant Design'],
    metric: '80% faster load · $1,199/yr saved',
    featured: true,
  },
  {
    id: 'cvinsight',
    title: 'CVInsight',
    subtitle: 'LLM-Powered Document Intelligence Platform',
    category: 'Enterprise DMS/ETL',
    year: '2024 – Present',
    route: '/projects/cvinsight',
    summary:
      'LLM-powered document intelligence workspace delivering structured extraction, summarization, and interactive AI chat backed by incremental Server-Sent Events (SSE) streaming.',
    stack: ['React', 'TypeScript', 'LLM', 'SSE'],
    metric: 'Streaming AI extraction & chat',
    featured: true,
  },
  {
    id: 'xpert-etl',
    title: 'XPERT ETL',
    subtitle: 'Oracle-to-SAP One-Click Data Transfer',
    category: 'Enterprise DMS/ETL',
    year: '2023 – Present',
    route: '/projects/xpert-etl',
    summary:
      'Standalone web application enabling one-click Oracle-to-SAP data transfers with staged validation, live run status monitoring, retry boundaries, and structured diff inspection.',
    stack: ['React', 'TypeScript', 'Oracle DB', 'SAP S/4HANA', 'SSE'],
    metric: 'One-click Oracle-to-SAP sync',
    featured: true,
  },
  {
    id: 'wms-kubota-escorts-tpi',
    title: 'WMS — Kubota / Escorts / TPI',
    subtitle: 'Oracle ERP & SAP S4/HANA Warehouse Systems',
    category: 'Enterprise / ERP',
    year: '2023 – 2025',
    route: '/projects/wms-kubota-escorts-tpi',
    summary:
      'Warehouse Management Systems integrated with Oracle ERP and SAP S4/HANA delivering real-time inventory tracking, QR generation, bin transfers, and Bluetooth thermal printing.',
    stack: ['React Native', 'Expo', 'TypeScript', 'Oracle ERP', 'SAP S4/HANA', 'QR / Bluetooth Print'],
    metric: 'Real-time ERP inventory sync',
    featured: true,
  },
  {
    id: 'precot-sfda',
    title: 'Precot SFDA',
    subtitle: 'Dynamic Schema-Driven Form Engine',
    category: 'Enterprise / ERP',
    year: '2023 – 2024',
    route: '/projects/precot-sfda',
    summary:
      'Automated 699+ manual industrial forms through a dynamic schema-driven React, Redux Toolkit, and TypeScript form engine with conditional logic and validation schemas.',
    stack: ['React', 'TypeScript', 'Redux Toolkit', 'Schema Engine'],
    metric: '699+ forms · 60% faster turnaround',
    featured: true,
  },
  {
    id: 'dealer-portal-pro',
    title: 'Dealer Portal Pro',
    subtitle: 'BGPPL · Mobile Approval Workflows',
    category: 'Mobile / ERP',
    year: '2023 – 2024',
    route: '/projects/dealer-portal-pro',
    summary:
      'Mobile application built for BGPPL streamlining multi-level purchase order and requisition approvals with role-aware queues, audit context, and real-time decision states.',
    stack: ['React Native', 'Expo', 'TypeScript', 'REST APIs', 'Approval Workflows'],
    metric: 'Multi-level PO & requisition approvals',
    featured: true,
  },
  {
    id: 'barcode-qr-erp',
    title: 'Barcode & QR ERP Applications',
    subtitle: 'DR Axion · Craftsman · TPI',
    category: 'Mobile / ERP',
    year: '2022 – 2025',
    route: '/projects/barcode-qr-erp',
    summary:
      'Oracle ERP integrated barcode/QR printing and inventory apps deployed across manufacturing clients (DR Axion, Craftsman, TPI) for accurate shop-floor scanning and labeling.',
    stack: ['React Native', 'Expo', 'Oracle ERP', 'QR / Barcode', 'Bluetooth Printing'],
    metric: '3 manufacturing client rollouts',
    featured: true,
  },
  {
    id: 'atum-ui',
    title: 'AtumUI',
    subtitle: '@nithish_atum/atumui · React Design System',
    category: 'npm Libraries',
    year: 'Published',
    route: '/packages/atum-ui',
    summary:
      'Published npm React design system providing composable layout primitives, form controls, and feedback components. Source repository is private; npm package and live showcase only.',
    stack: ['React', 'TypeScript', 'Design Systems', 'Layout Primitives'],
    metric: 'Public npm · v1.0.0',
    featured: true,
  },
  {
    id: 'atum-icons',
    title: 'atum-icons',
    subtitle: 'atum-icons · SVG Component Pipeline',
    category: 'npm Libraries',
    year: 'Published',
    route: '/packages/atum-icons',
    summary:
      'Published npm SVG icon library offering 850+ icons across 6 variants (Linear, Outline, Bold, Bulk, Broken, Twotone), compiled via a Figma-to-React SVGO/SVGR pipeline.',
    stack: ['React', 'TypeScript', 'SVGO', 'SVGR', 'Figma Pipeline'],
    metric: '850+ icons · 6 variants',
    featured: true,
  },
  {
    id: 'atum-localization',
    title: 'atum-localization',
    subtitle: 'Zero-Dependency Runtime i18n + StringShift',
    category: 'npm Libraries',
    year: 'Published',
    route: '/packages/atum-localization',
    summary:
      'Published npm zero-dependency runtime i18n package built on useSyncExternalStore with StringShift direction. Source repository is private; public npm package and live showcase only.',
    stack: ['TypeScript', 'React', 'useSyncExternalStore', 'StringShift'],
    metric: 'Public npm · v1.0.3',
    featured: true,
  },
];

export const CASE_STUDIES: Record<CaseStudySlug, CaseStudyDetail> = {
  'contentverse-dms': {
    slug: 'contentverse-dms',
    eyebrow: 'Case Study · Enterprise DMS',
    title: 'Contentverse Lite / DMS',
    subtitle: 'Computhink · Legacy Migration & Document Viewing Platform',
    category: 'Enterprise DMS/ETL',
    summary:
      'Enterprise content management suite for Computhink. Led the incremental migration of legacy Java, jQuery, and JSP interfaces to a modular React, TypeScript, Redux Toolkit, and TanStack Query SPA with Syncfusion and LEADTOOLS document viewers.',
    stats: [
      { label: 'Load Reduction', value: '80%' },
      { label: 'SDK Savings', value: '$1,199/yr' },
      { label: 'Client', value: 'Computhink' },
      { label: 'Role', value: 'Senior Frontend' },
    ],
    stack: ['React', 'TypeScript', 'Redux Toolkit', 'TanStack Query', 'Ant Design', 'Syncfusion', 'LEADTOOLS', 'Vite'],
    modulesTitle: 'Platform Surfaces',
    modulesSubtitle: 'Core modules delivered within the Contentverse enterprise DMS migration.',
    modules: [
      {
        id: 'cv-web-lite',
        name: 'CV Web Lite',
        role: 'Legacy Migration & Document Viewer',
        description:
          'Migrated legacy Java, jQuery, and JSP document repository screens to a modular React and TypeScript SPA, cutting initial page load times by 80%. Replaced a commercial viewer SDK with an in-browser React viewer, removing $1,199/year in licensing costs.',
        stack: ['React', 'TypeScript', 'Redux Toolkit', 'Syncfusion', 'LEADTOOLS'],
      },
      {
        id: 'cv-core',
        name: 'CV Core & Shell',
        role: 'Shared Frontend Platform & Standards',
        description:
          'Unified enterprise DMS shell combining Ant Design data tables, permission-aware tree navigation, audit trails, and shared component standards enforced via lint rules and code reviews.',
        stack: ['React', 'TypeScript', 'TanStack Query', 'Ant Design', 'Code-Splitting'],
      },
      {
        id: 'viewer-layer',
        name: 'Document Viewer Layer',
        role: 'Multi-Format Rendering Pipeline',
        description:
          'Evaluated and integrated Syncfusion document/PDF viewers and LEADTOOLS alongside custom in-browser React rendering paths for multi-format enterprise records with lazy page loading.',
        stack: ['Syncfusion', 'LEADTOOLS', 'React', 'TypeScript'],
      },
    ],
    breakdownTitle: 'Architecture Breakdown',
    breakdown: [
      {
        eyebrow: '01 · Migration',
        title: 'Incremental JSP → React Rollout',
        description:
          'Isolated routes with Vite code-splitting while honoring existing REST contracts so enterprise teams stayed productive throughout the migration.',
      },
      {
        eyebrow: '02 · State',
        title: 'Redux Toolkit + TanStack Query',
        description:
          'Separated authenticated workspace UI state in Redux Toolkit from cached document lists, pagination, and retries managed by TanStack Query.',
      },
      {
        eyebrow: '03 · Viewers',
        title: 'Cost-Conscious Viewing Stack',
        description:
          'Combined Syncfusion/LEADTOOLS compatibility with an in-browser React viewer to eliminate $1,199/yr in recurring SDK fees.',
      },
    ],
    tradeoffs: [
      {
        question: 'Why replace the commercial third-party viewer SDK?',
        answer:
          'The commercial viewer added $1,199/year in recurring licensing and limited styling and rendering control inside React. Moving to an in-browser React viewer preserved multi-format rendering while enabling lazy page loads and smaller bundles.',
      },
      {
        question: 'Why migrate incrementally instead of a big-bang rewrite?',
        answer:
          'Enterprise customers could not pause document operations for a full rewrite. Shipping CV Web Lite progressively reduced risk and delivered an 80% faster initial load early in the rollout.',
      },
    ],
  },

  cvinsight: {
    slug: 'cvinsight',
    eyebrow: 'Case Study · AI Document Intelligence',
    title: 'CVInsight',
    subtitle: 'LLM-Powered Extraction, Summarization & Interactive AI Chat',
    category: 'Enterprise DMS/ETL',
    summary:
      'LLM-powered document intelligence platform enabling automated metadata extraction, concise document summarization, and interactive AI chat over enterprise repositories with real-time Server-Sent Events (SSE) streaming.',
    stats: [
      { label: 'Core Capability', value: 'LLM + SSE' },
      { label: 'Workflows', value: 'Extract / Chat' },
      { label: 'Transport', value: 'SSE Streams' },
      { label: 'Frontend', value: 'React + TS' },
    ],
    stack: ['React', 'TypeScript', 'LLM', 'SSE'],
    modulesTitle: 'Intelligence Capabilities',
    modulesSubtitle: 'Primary user-facing workflows engineered for dense enterprise documents.',
    modules: [
      {
        id: 'extraction',
        name: 'Structured Extraction',
        role: 'Key-Value & Entity Extraction UI',
        description:
          'Surface extracted entities, document fields, and confidence cues beside the source document so reviewers can verify and approve structured output quickly.',
        stack: ['React', 'TypeScript', 'LLM'],
      },
      {
        id: 'summarization',
        name: 'Document Summarization',
        role: 'Progressive Reading & Digest Views',
        description:
          'Streams concise summaries of long enterprise documents into clean reading panes while keeping scroll and navigation responsive during token delivery.',
        stack: ['React', 'TypeScript', 'LLM', 'SSE'],
      },
      {
        id: 'ai-chat',
        name: 'Interactive AI Chat',
        role: 'Contextual Q&A Over Documents',
        description:
          'Conversational interface allowing users to query document repositories with incremental SSE token rendering, cancellation controls, and clear error recovery.',
        stack: ['React', 'TypeScript', 'LLM', 'SSE'],
      },
    ],
    breakdownTitle: 'Architecture Breakdown',
    breakdown: [
      {
        eyebrow: '01 · Streaming',
        title: 'Incremental SSE Rendering',
        description:
          'Handled chunked Server-Sent Events directly in React state buffers so long LLM responses stream smoothly without freezing the interface.',
      },
      {
        eyebrow: '02 · UX Resilience',
        title: 'Dense Payload Responsiveness',
        description:
          'Memoized message blocks and controlled updates keep long summarization and chat sessions crisp even under large document contexts.',
      },
      {
        eyebrow: '03 · Simplicity',
        title: 'Focused Frontend Stack',
        description:
          'Kept the UI surface tightly scoped around React, TypeScript, LLM integrations, and SSE—avoiding unnecessary bidirectional protocol overhead.',
      },
    ],
    tradeoffs: [
      {
        question: 'Why SSE instead of WebSockets for AI chat and summarization?',
        answer:
          'LLM token generation is fundamentally server-to-client streaming. SSE simplifies corporate proxy compatibility, gives predictable reconnection behavior, and keeps client state straightforward.',
      },
      {
        question: 'How were long streaming responses kept from causing UI jank?',
        answer:
          'Isolating active streaming output from settled conversation history prevented unnecessary re-renders across prior turns and dense document panes.',
      },
    ],
  },

  'xpert-etl': {
    slug: 'xpert-etl',
    eyebrow: 'Case Study · Enterprise ETL',
    title: 'XPERT ETL',
    subtitle: 'Oracle-to-SAP One-Click Data Transfer Web Application',
    category: 'Enterprise DMS/ETL',
    summary:
      'Standalone enterprise ETL web application built for one-click Oracle-to-SAP data transfers—featuring staged validation, live run status feeds via SSE, retry boundaries, and structured diff inspection.',
    stats: [
      { label: 'Transfer Flow', value: 'One-Click' },
      { label: 'Source', value: 'Oracle DB' },
      { label: 'Target', value: 'SAP S/4HANA' },
      { label: 'Live Feed', value: 'SSE Status' },
    ],
    stack: ['React', 'TypeScript', 'Oracle DB', 'SAP S/4HANA', 'SSE'],
    breakdownTitle: 'Pipeline Workflow',
    breakdown: [
      {
        eyebrow: '01 · Validate',
        title: 'Pre-Flight Schema Checks',
        description:
          'Surfaced staged validation checks before transfer execution so operations teams catch mismatched fields or missing records prior to writing to SAP.',
      },
      {
        eyebrow: '02 · Transfer',
        title: 'One-Click Oracle-to-SAP Runs',
        description:
          'Streamlined multi-step data migration tasks into a single guided trigger with clear progress states, record counts, and scoped retry boundaries.',
      },
      {
        eyebrow: '03 · Inspect',
        title: 'Live Run Logs & Diff Inspection',
        description:
          'Delivered real-time run status updates over Server-Sent Events alongside structured diff inspection for faster triage when batches fail.',
      },
    ],
    tradeoffs: [
      {
        question: 'Why expose staged validation instead of running transfers blindly?',
        answer:
          'Enterprise ERP datasets are costly to roll back after partial writes. Making validation results visible upfront dramatically reduces failed production runs.',
      },
      {
        question: 'Why separate XPERT ETL from the DMS workspace?',
        answer:
          'Operations engineers run scheduled Oracle-to-SAP syncs with different permissions and monitoring workflows than DMS end users, so a standalone web app kept both experiences focused.',
      },
    ],
  },

  'wms-kubota-escorts-tpi': {
    slug: 'wms-kubota-escorts-tpi',
    eyebrow: 'Case Study · Enterprise / ERP',
    title: 'WMS — Kubota / Escorts / TPI',
    subtitle: 'Warehouse Management Systems for Oracle ERP & SAP S4/HANA',
    category: 'Enterprise / ERP',
    summary:
      'Warehouse Management Systems integrated with Oracle ERP and SAP S4/HANA across Kubota, Escorts, and TPI—covering real-time inventory visibility, QR code generation, bin movements, and Bluetooth thermal printing.',
    stats: [
      { label: 'Deployments', value: 'Kubota · Escorts · TPI' },
      { label: 'ERP Core', value: 'Oracle & SAP' },
      { label: 'Labeling', value: 'QR + BT Print' },
      { label: 'Inventory', value: 'Real-Time' },
    ],
    stack: ['React Native', 'Expo', 'TypeScript', 'Oracle ERP', 'SAP S4/HANA', 'QR Generation', 'Bluetooth Printing'],
    breakdownTitle: 'End-to-End Warehouse Workflow',
    breakdown: [
      {
        eyebrow: '01 · Receive & Scan',
        title: 'QR Generation & Capture',
        description:
          'Generated and scanned batch/bin QR codes across receiving and put-away flows with duplicate-read suppression and manual SKU fallback.',
      },
      {
        eyebrow: '02 · Validate & Sync',
        title: 'Oracle ERP & SAP S4/HANA Integration',
        description:
          'Verified payload schemas against active orders and bin locations before committing real-time inventory updates back to Oracle ERP and SAP S4/HANA.',
      },
      {
        eyebrow: '03 · Track',
        title: 'Real-Time Inventory Visibility',
        description:
          'Provided accurate stock counts, bin transfers, and dispatch acknowledgements designed to hold up over intermittent shop-floor connectivity.',
      },
      {
        eyebrow: '04 · Print',
        title: 'Bluetooth Thermal Printing',
        description:
          'Engineered calibrated Bluetooth printing templates maintaining crisp column alignment across varying paper widths and mobile printer hardware.',
      },
    ],
    tradeoffs: [
      {
        question: 'How were differences across Kubota, Escorts, and TPI handled?',
        answer:
          'Shared core scanning, validation, and Bluetooth print modules stayed consistent while ERP payload adapters mapped cleanly to each client’s Oracle ERP or SAP S4/HANA contract.',
      },
      {
        question: 'What solved Bluetooth thermal label misalignment?',
        answer:
          'Explicit printer-width calibration profiles and standardized QR dimension rules ensured consistent label output across mixed warehouse printer models.',
      },
    ],
  },

  'precot-sfda': {
    slug: 'precot-sfda',
    eyebrow: 'Case Study · Enterprise / ERP',
    title: 'Precot SFDA',
    subtitle: 'Dynamic Schema-Driven Industrial Form Engine',
    category: 'Enterprise / ERP',
    summary:
      'Digitized and automated 699+ manual industrial compliance and shop-floor forms via a dynamic schema-driven React, Redux Toolkit, and TypeScript form engine with conditional logic and validation rules.',
    stats: [
      { label: 'Forms Automated', value: '699+' },
      { label: 'Turnaround', value: '60% faster' },
      { label: 'Architecture', value: 'Schema Engine' },
      { label: 'State', value: 'Redux Toolkit' },
    ],
    stack: ['React', 'TypeScript', 'Redux Toolkit', 'Schema Engine', 'Dynamic Validation'],
    breakdownTitle: 'Engine Architecture',
    breakdown: [
      {
        eyebrow: '01 · Schema',
        title: 'Metadata-Driven Definitions',
        description:
          'Modeled inputs, sections, repeating groups, and field rules as declarative JSON/TypeScript schemas instead of hand-coding 699+ individual React pages.',
      },
      {
        eyebrow: '02 · Logic',
        title: 'Conditional Fields & Validation',
        description:
          'Evaluated cross-field dependencies, visibility rules, and validation constraints dynamically in Redux Toolkit state as operators complete each form.',
      },
      {
        eyebrow: '03 · Scale',
        title: 'Lazy-Loaded Form Delivery',
        description:
          'Loaded form schemas on demand so adding or revising compliance templates required zero regressions across unrelated industrial workflows.',
      },
    ],
    tradeoffs: [
      {
        question: 'Why build a schema-driven engine instead of individual form components?',
        answer:
          'Maintaining 699+ bespoke React forms does not scale. A declarative schema engine eliminated duplicated validation/layout code and reduced turnaround time by 60%.',
      },
      {
        question: 'How was complex form state kept predictable?',
        answer:
          'Strong TypeScript schema contracts paired with normalized Redux Toolkit slices made conditional field updates, drafts, and submissions deterministic.',
      },
    ],
  },

  'dealer-portal-pro': {
    slug: 'dealer-portal-pro',
    eyebrow: 'Case Study · Mobile / ERP',
    title: 'Dealer Portal Pro',
    subtitle: 'BGPPL · Multi-Level PO & Requisition Approval App',
    category: 'Mobile / ERP',
    summary:
      'Mobile application built for BGPPL enabling stakeholders to review and execute multi-level purchase order (PO) and requisition approvals directly from their phones with clear escalation visibility.',
    stats: [
      { label: 'Client', value: 'BGPPL' },
      { label: 'Workflow', value: 'Multi-Level' },
      { label: 'Scope', value: 'PO & Requisitions' },
      { label: 'Platform', value: 'Mobile / ERP' },
    ],
    stack: ['React Native', 'Expo', 'TypeScript', 'REST APIs', 'Approval Workflows'],
    breakdownTitle: 'Approval Flow Design',
    breakdown: [
      {
        eyebrow: '01 · Queues',
        title: 'Role-Aware Approval Inbox',
        description:
          'Grouped pending purchase orders and requisitions by approver tier so decision-makers immediately see actionable items requiring sign-off.',
      },
      {
        eyebrow: '02 · Context',
        title: 'Line-Item & Audit Visibility',
        description:
          'Presented line-item totals, prior approver remarks, and requisition history inside compact mobile screens to support confident approvals on the go.',
      },
      {
        eyebrow: '03 · Action',
        title: 'Multi-Level Sign-Off & Rejection',
        description:
          'Handled sequential multi-tier approvals, rejections with mandatory remarks, and synchronized status updates back to ERP backend APIs.',
      },
    ],
    tradeoffs: [
      {
        question: 'Why design the approval workflow mobile-first for BGPPL?',
        answer:
          'Approvers frequently operate away from desktop ERP terminals; moving multi-level PO and requisition sign-offs to mobile removed approval bottlenecks.',
      },
      {
        question: 'How were accidental duplicate approvals prevented?',
        answer:
          'Explicit confirmation states, disabled submit guards during in-flight requests, and immediate list reconciliation prevented repeated mutations.',
      },
    ],
  },

  'barcode-qr-erp': {
    slug: 'barcode-qr-erp',
    eyebrow: 'Case Study · Mobile / ERP',
    title: 'Barcode & QR ERP Applications',
    subtitle: 'Oracle ERP Integrated Printing & Inventory Apps · DR Axion · Craftsman · TPI',
    category: 'Mobile / ERP',
    summary:
      'Oracle ERP integrated barcode and QR printing and inventory mobile applications engineered for manufacturing clients—DR Axion, Craftsman, and TPI—supporting reliable floor scanning, stock verification, and label printing.',
    stats: [
      { label: 'Clients', value: 'DR Axion · Craftsman · TPI' },
      { label: 'ERP Integration', value: 'Oracle ERP' },
      { label: 'Hardware', value: 'Scanner + Printer' },
      { label: 'Platform', value: 'Mobile / ERP' },
    ],
    stack: ['React Native', 'Expo', 'Oracle ERP', 'Barcode / QR', 'Bluetooth Printing'],
    breakdownTitle: 'Shop-Floor Capabilities',
    breakdown: [
      {
        eyebrow: '01 · Scan',
        title: 'Rapid Barcode & QR Capture',
        description:
          'Built responsive camera and handheld scanning workflows with duplicate-read suppression and manual entry fallbacks for damaged industrial labels.',
      },
      {
        eyebrow: '02 · Sync',
        title: 'Oracle ERP Inventory Updates',
        description:
          'Connected floor transactions directly to Oracle ERP endpoints with strict validation so stock receipts, issues, and transfers stay accurate.',
      },
      {
        eyebrow: '03 · Print',
        title: 'Consistent Label Printing',
        description:
          'Delivered barcode and QR label generation tuned for manufacturing printer hardware across DR Axion, Craftsman, and TPI deployments.',
      },
    ],
    tradeoffs: [
      {
        question: 'How were multiple manufacturing clients supported cleanly?',
        answer:
          'Reusing core barcode/QR scanning, label formatting, and retry primitives kept maintenance low while accommodating each plant’s Oracle ERP workflow rules.',
      },
      {
        question: 'What addressed real-world shop-floor reliability?',
        answer:
          'Haptic scan feedback, clear success/error contrast, and explicit retry states kept operators moving despite worn labels and inconsistent floor Wi-Fi.',
      },
    ],
  },
};

export const CASE_STUDY_ORDER: CaseStudySlug[] = [
  'contentverse-dms',
  'cvinsight',
  'xpert-etl',
  'wms-kubota-escorts-tpi',
  'precot-sfda',
  'dealer-portal-pro',
  'barcode-qr-erp',
];
