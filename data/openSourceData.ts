interface Repo {
  name: string
  description: string
  href: string
}

const openSourceData: Repo[] = [
  {
    name: 'TokenBudgetMiddleware',
    description:
      'Proposal to LangChain: per-turn and per-thread token budgets for agents. Not merged.',
    href: 'https://github.com/langchain-ai/langchain/pull/40644',
  },
  {
    name: 'dstack ls',
    description: 'Merged contribution to dstack, extending its command for listing run artifacts.',
    href: 'https://github.com/dstackai/dstack/pull/221',
  },
  {
    name: 'mlops',
    description:
      'Image classification pipeline that retrains itself when the dataset changes, on AWS.',
    href: 'https://github.com/sauravsolanki/mlops',
  },
  {
    name: 'code-llama',
    description: 'A small demo of running Code Llama locally with Ollama and Gradio.',
    href: 'https://github.com/sauravsolanki/code-llama',
  },
  {
    name: 'newsfeed',
    description: 'Event-driven YouTube video feed built with FastAPI, Redis and Docker.',
    href: 'https://github.com/sauravsolanki/newsfeed',
  },
]

export default openSourceData
