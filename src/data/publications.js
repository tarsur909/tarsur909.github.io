// Publication records. `me` flags Tarun in the author list; `eq` appends the
// equal-contribution asterisk. `status` renders a gold Oral/Spotlight badge.
//
// Optional impact rows, each rendered as a labeled strip of logo chips:
//   adoptions  — organizations using the work ("Used by")   { name, logo, href?, wordmark? }
//   featured   — press / social coverage         { name, logo, href, note? }
//   downloads  — open-source usage               { total, datasets?: { total, href } }
// Links accept an optional `note` (e.g. star count) and `logo`.
// `venues` (array) may replace `venue` when a paper appears at several venues;
// a venue given as { label, review: true } renders in the accent "under review" style.
const L = (f) => `/images/logos/${f}`

const logos = {
  nvidia: L('nvidia.png'),
  capitalOne: L('capitalone.svg'),
  x: L('x.svg'),
  venturebeat: L('venturebeat.png'),
  hackernews: L('hackernews.svg'),
  huggingface: L('huggingface.svg'),
  nomic: L('nomic.png'),
  salesforce: L('salesforce.png'),
  roomote: L('roomote.png'),
  jscpd: L('jscpd.png'),
  modal: L('modal.png'),
  marktechpost: L('marktechpost.png'),
  dailydoseofds: L('dailydoseofds.png'),
}

export const publications = [
  {
    title: 'Block Parallelism for Efficient Distributed Long-Context Diffusion Language Model Training',
    authors: [
      { name: 'Tarun Suresh', me: true, eq: true },
      { name: 'Pranshu Chaturvedi', eq: true },
      { name: 'Hangoo Kang', eq: true },
      { name: 'Parth Shroff' },
      { name: 'Ishan S. Khare' },
      { name: 'Hermann Kumbong' },
      { name: 'Azalia Mirhoseini' },
    ],
    venues: [
      { label: 'Under Review', review: true },
      'DiffuLM Workshop @ NeurIPS 2026',
      'LCFM Workshop @ NeurIPS 2026',
    ],
    adoptions: [
      { name: 'Capital One', logo: logos.capitalOne, wordmark: true },
      { name: 'NVIDIA', logo: logos.nvidia },
    ],
    links: [
      { label: 'pdf', href: 'https://arxiv.org/pdf/2609.19242' },
      { label: 'website', href: 'https://scalingintelligence.stanford.edu/Turbo-dLLM/' },
      { label: 'code', href: 'https://github.com/ScalingIntelligence/Turbo-dLLM' },
    ],
  },
  {
    title: 'Contrastive Language Models: Scaling Laws for System One Decision Models',
    authors: [
      { name: 'Jacky Kwok' },
      { name: 'Hangoo Kang' },
      { name: 'Tarun Suresh', me: true },
      { name: 'Jon Saad-Falcon' },
      { name: 'Marco Pavone' },
      { name: 'Christopher Ré' },
      { name: 'Azalia Mirhoseini' },
    ],
    featured: [
      { name: 'X Trending', logo: logos.x, href: 'https://x.com/i/trending/2102963269082497183', note: '1M views' },
      {
        name: 'VentureBeat',
        logo: logos.venturebeat,
        href: 'https://venturebeat.com/technology/stanford-and-nvidias-open-clm-8b-caches-reusable-agent-actions-and-runs-up-to-9x-faster-than-jev-in-tests',
      },
      {
        name: 'MarkTechPost',
        logo: logos.marktechpost,
        href: 'https://www.marktechpost.com/2026/09/23/contrastive-lm-releases-clm-8b-an-open-system-one-model-that-scores-agent-actions-up-to-9x-faster-than-jev/',
      },
      { name: 'Hacker News', logo: logos.hackernews, href: 'https://news.ycombinator.com/item?id=49826221', note: '177 pts' },
      {
        name: 'Daily Dose of DS',
        logo: logos.dailydoseofds,
        href: 'https://blog.dailydoseofds.com/p/contrastive-language-model-clearly',
      },
    ],
    links: [
      { label: 'blog', href: 'https://contrastive-lm.notion.site/' },
      { label: 'code', href: 'https://github.com/Contrastive-LM/CLM', note: '3.2k ★' },
      { label: 'model', href: 'https://huggingface.co/Contrastive-LM/CLM-v0.1-8B', note: '#5 trending', logo: logos.huggingface },
    ],
  },
  {
    title: 'CoRNStack: High-Quality Contrastive Data for Better Code Retrieval and Reranking',
    authors: [
      { name: 'Tarun Suresh', me: true, eq: true },
      { name: 'Revanth Gangi Reddy', eq: true },
      { name: 'Yifei Xu' },
      { name: 'Zach Nussbaum' },
      { name: 'Andriy Mulyar' },
      { name: 'Brandon Duderstadt' },
      { name: 'Heng Ji' },
    ],
    venue: 'ICLR 2025',
    // All-time Hugging Face downloads (huggingface.co/api, Nov 2026):
    // models: CodeRankEmbed 3.34M + Nomic Embed Code 3.43M;
    // datasets: the six nomic-ai/cornstack-*-v1 splits, 135,016 combined.
    downloads: {
      total: '6.7M+',
      datasets: { total: '135K', href: 'https://huggingface.co/datasets?search=nomic-ai%2Fcornstack' },
    },
    adoptions: [
      { name: 'Nomic', logo: logos.nomic, href: 'https://www.nomic.ai/news/introducing-state-of-the-art-nomic-embed-code' },
      { name: 'Salesforce', logo: logos.salesforce, href: 'https://www.salesforce.com/' },
      { name: 'Roomote', logo: logos.roomote, href: 'https://roomote.dev/' },
      { name: 'jscpd', logo: logos.jscpd, href: 'https://jscpd.dev/' },
    ],
    featured: [
      { name: 'Modal', logo: logos.modal, href: 'https://modal.com/blog/6-best-code-embedding-models-compared' },
    ],
    links: [
      { label: 'pdf', href: 'https://openreview.net/pdf?id=iyJOUELYir' },
      { label: 'blog', href: 'https://gangiswag.github.io/cornstack' },
      { label: 'code', href: 'https://github.com/gangiswag/cornstack' },
    ],
  },
  {
    title: 'ThunderSyncRL: Lossless Acceleration of Agentic Reinforcement Learning',
    authors: [
      { name: 'Seil Kang', eq: true },
      { name: 'Hangoo Kang', eq: true },
      { name: 'Tarun Suresh', me: true },
      { name: 'Youngeun Kim' },
      { name: 'Shreyas Pimpalgaonkar' },
      { name: 'Seong Jae Hwang' },
      { name: 'Azalia Mirhoseini' },
    ],
    venue: 'LCFM Workshop @ NeurIPS 2026',
    links: [
      { label: 'pdf', href: 'https://arxiv.org/pdf/2610.05935' },
      { label: 'blog', href: 'https://seilk.github.io/thundersync' },
      { label: 'code', href: 'https://github.com/seilk/thundersync' },
    ],
  },
  {
    title: 'TRACE: Capability-Targeted Agentic Training',
    authors: [
      { name: 'Hangoo Kang', eq: true },
      { name: 'Tarun Suresh', me: true, eq: true },
      { name: 'Jon Saad-Falcon' },
      { name: 'Azalia Mirhoseini' },
    ],
    venue: 'AIWild Workshop @ ICML 2026',
    status: 'spotlight',
    featured: [
      {
        name: 'MarkTechPost',
        logo: logos.marktechpost,
        href: 'https://www.marktechpost.com/2026/07/13/stanford-researchers-introduce-trace/',
      },
    ],
    links: [
      { label: 'pdf', href: 'https://arxiv.org/pdf/2604.05336' },
      { label: 'blog', href: 'https://scalingintelligence.stanford.edu/blogs/trace/' },
      { label: 'code', href: 'https://github.com/ScalingIntelligence/TRACE' },
    ],
  },
  {
    title: 'DINGO: Constrained Inference for Diffusion LLMs',
    authors: [
      { name: 'Tarun Suresh', me: true, eq: true },
      { name: 'Debangshu Banerjee', eq: true },
      { name: 'Shubham Ugare' },
      { name: 'Sasa Misailovic' },
      { name: 'Gagandeep Singh' },
    ],
    venue: 'NeurIPS 2025',
    links: [
      { label: 'pdf', href: 'https://openreview.net/pdf?id=KaYMGsnZ4R' },
      { label: 'website', href: 'https://structuredllm.com/' },
      { label: 'code', href: 'https://github.com/uiuc-focal-lab/diffusion_constrain' },
    ],
  },
  {
    title: 'BEAVER: An Efficient Deterministic LLM Verifier',
    authors: [
      { name: 'Tarun Suresh', me: true, eq: true },
      { name: 'Nalin Wadhwa', eq: true },
      { name: 'Debangshu Banerjee' },
      { name: 'Gagandeep Singh' },
    ],
    venue: 'VerifAI Workshop @ ICLR 2026',
    status: 'oral',
    links: [
      { label: 'pdf', href: 'https://arxiv.org/pdf/2512.05439v2' },
      { label: 'website', href: 'https://beaverframework.pages.dev/' },
      { label: 'code', href: 'https://github.com/BeaverFramework/Beaver' },
    ],
  },
  {
    title: 'CRANE: Reasoning with Constrained LLM Generation',
    authors: [
      { name: 'Debangshu Banerjee', eq: true },
      { name: 'Tarun Suresh', me: true, eq: true },
      { name: 'Shubham Ugare' },
      { name: 'Sasa Misailovic' },
      { name: 'Gagandeep Singh' },
    ],
    venue: 'ICML 2025',
    links: [
      { label: 'pdf', href: 'https://openreview.net/pdf?id=wKs9fHYxCV' },
      { label: 'website', href: 'https://structuredllm.com/' },
      { label: 'code', href: 'https://github.com/uiuc-focal-lab/CRANE' },
    ],
  },
  {
    title: 'Quokka: Accelerating Program Verification with LLMs via Invariant Synthesis',
    authors: [
      { name: 'Anjiang Wei' },
      { name: 'Tarun Suresh', me: true },
      { name: 'Tianran Sun' },
      { name: 'Haoze Wu' },
      { name: 'Ke Wang' },
      { name: 'Alex Aiken' },
    ],
    venues: ['COLM 2026', 'VerifAI Workshop @ ICLR 2026'],
    status: 'oral',
    links: [
      { label: 'pdf', href: 'https://arxiv.org/pdf/2509.21629' },
      { label: 'code', href: 'https://github.com/Anjiang-Wei/Quokka' },
    ],
  },
  {
    title: 'Is Watermarking LLM-Generated Code Robust?',
    authors: [
      { name: 'Tarun Suresh', me: true },
      { name: 'Shubham Ugare' },
      { name: 'Gagandeep Singh' },
      { name: 'Sasa Misailovic' },
    ],
    venue: 'Tiny Papers Track @ ICLR 2024',
    status: 'oral',
    links: [
      { label: 'pdf', href: 'https://arxiv.org/pdf/2403.17983.pdf' },
      { label: 'code', href: 'https://github.com/uiuc-arc/llm-code-watermark' },
    ],
  },
]
