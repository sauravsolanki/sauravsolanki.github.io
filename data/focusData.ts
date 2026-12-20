interface Focus {
  title: string
  what: string
  why: string
  link?: { href: string; label: string }
}

const focusData: Focus[] = [
  {
    title: 'Agents that know when to stop',
    what: 'I wrote a token-budget middleware for LangChain. When an agent overspends, it stops calling tools, sums up what it has done, and asks how to proceed. It is a proposal and has not been merged.',
    why: 'AI has to earn more than it costs. A runaway agent is a bill, not a product.',
    link: {
      href: 'https://github.com/langchain-ai/langchain/pull/40644',
      label: 'Read the proposal',
    },
  },
  {
    title: 'Agents you can trust',
    what: 'Evaluation and memory: judging whether an answer is grounded, catching regressions before release, and remembering what people have already said.',
    why: 'Impact comes from the thousandth answer being right, not the first demo.',
    link: { href: '/projects', label: 'See the work' },
  },
  {
    title: 'AI for social change',
    what: 'My first serious ML project was MAVI, a device that helps visually impaired people get around. It is still the kind of problem I most want to work on.',
    why: 'The people who could gain the most from AI are often the last it is built for.',
    link: { href: '/blog/mavi-iit-delhi', label: 'Read about MAVI' },
  },
]

export default focusData
