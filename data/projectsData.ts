export interface Project {
  title: string
  org: string
  period: string
  /** The one number worth remembering, and what it measures */
  metric: string
  metricLabel: string
  description: string
  /** Why the work mattered, in one or two sentences */
  why: string
  tags: string[]
  href?: string
  /** Shown on the home page */
  featured?: boolean
}

const projectsData: Project[] = [
  {
    title: 'Agentic AI copilot',
    org: 'Sumo Logic',
    period: '2024 – 2026',
    metric: '60%',
    metricLabel: 'lower response latency',
    description:
      'Co-led the design of a platform-wide LLM copilot serving 30K users across 5K enterprise customers. I owned context orchestration and the token-efficiency layer: summarization, trimming and prompt caching.',
    why: 'An assistant that is slow or expensive gets switched off. The same work also cut inference cost by about 30%.',
    tags: ['Context orchestration', 'Summarization', 'Prompt caching'],
    featured: true,
  },
  {
    title: 'Long-term memory for agents',
    org: 'Sumo Logic',
    period: '2024 – 2026',
    metric: '30%',
    metricLabel: 'of user prompts grounded in memory',
    description:
      'Architected shared memory across organisation and user scopes. People can save memories themselves, and an observer agent extracts and consolidates the useful ones from live conversation. Retrieval pairs a hot-memory cache with agentic RAG.',
    why: 'Nobody should have to explain their setup twice. Reference latency fell from 12 minutes to 4, and memory shipped across all agents.',
    tags: ['Agent memory', 'Agentic RAG', 'Human in the loop'],
    featured: true,
  },
  {
    title: 'Agent evaluation platform',
    org: 'Sumo Logic',
    period: '2024 – 2026',
    metric: '0.85',
    metricLabel: 'groundedness across all agents',
    description:
      'Took the eval suite from prototype to production: an orchestrator routes agent output to an LLM judge and deliberately samples low-confidence cases. An offline regression suite covers 70% of production prompt traffic and runs in CI.',
    why: 'You cannot improve an agent you cannot measure. The improvement cycle went from weeks to days.',
    tags: ['LLM-as-judge', 'Phoenix', 'CI/CD'],
    featured: true,
  },
  {
    title: 'MCP server and plugins',
    org: 'Sumo Logic',
    period: '2024 – 2026',
    metric: '20',
    metricLabel: 'scenarios in the eval framework',
    description:
      'Owned MCP support and the plugin offering that bring Sumo Logic into tools such as Claude Code and GitHub, along with the evaluation framework behind them.',
    why: 'Engineers already have a place where they work. The data should come to them.',
    tags: ['MCP', 'Claude Code', 'Evals'],
  },
  {
    title: 'Intent detection and log-source retrieval',
    org: 'Sumo Logic',
    period: '2024 – 2026',
    metric: '<500 ms',
    metricLabel: 'to understand a query',
    description:
      'Built an intent service that became the foundation for conversational analytics, improving query interpretation accuracy by 70%, and a 2-second log-source detection pipeline using hybrid lexical and semantic retrieval.',
    why: 'People know what they want to ask long before they know the query syntax.',
    tags: ['NLP', 'Hybrid retrieval', 'Transformers'],
    href: '/blog/intent-detection-nlp',
  },
  {
    title: 'End-to-end MLOps platform',
    org: 'SenseHawk',
    period: '2023 – 2024',
    metric: '90%',
    metricLabel: 'shorter ML cycle time',
    description:
      'Co-led the design of an automated platform on AWS running 5 production models for 45 client organisations, from training and registry through serving and drift detection.',
    why: 'Models only create value once they ship, and keep shipping.',
    tags: ['AWS', 'MLflow', 'Kubernetes'],
    href: '/blog/mlops-automation-aws',
    featured: true,
  },
  {
    title: 'Computer vision for solar construction',
    org: 'SenseHawk',
    period: '2023 – 2024',
    metric: '70%',
    metricLabel: 'less weekly reporting time',
    description:
      'Deployed YOLOv8, U-Net, SAM and transformer models over roughly 10 TB of drone imagery a week, across thousands of solar sites.',
    why: 'Less time spent on reports is more time spent building solar capacity.',
    tags: ['YOLOv8', 'SAM', 'Airflow'],
    href: '/blog/computer-vision-solar',
  },
  {
    title: 'Edge inference and fleet platform',
    org: 'DeepEdge.ai',
    period: '2021 – 2023',
    metric: '25–30%',
    metricLabel: 'faster on-device inference',
    description:
      'Sped up models on constrained hardware through quantization and structured pruning, and architected the web platform for provisioning, monitoring and managing devices.',
    why: 'Plenty of useful places for AI have no data centre nearby. The platform also cut model management time by 80%.',
    tags: ['TensorRT', 'OpenVINO', 'Quantization'],
    href: '/blog/edge-ai-optimization',
  },
  {
    title: 'MAVI: mobility assistance for the visually impaired',
    org: 'IIT Delhi',
    period: '2019 – 2020',
    metric: '40–70%',
    metricLabel: 'faster on-device processing',
    description:
      'Coordinated a team of six building an assistive edge device that detects objects, reads signboards and recognises faces, and architected its inference pipeline.',
    why: 'For someone who cannot see the sign, speed is the difference between a demo and a usable device.',
    tags: ['Assistive tech', 'Edge AI', 'Research'],
    href: '/blog/mavi-iit-delhi',
  },
]

export default projectsData
