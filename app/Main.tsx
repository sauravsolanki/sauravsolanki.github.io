import RealProblems from '@/components/RealProblems'
import Image from '@/components/Image'
import Link from '@/components/Link'
import ProjectRow from '@/components/ProjectRow'
import experienceData from '@/data/experienceData'
import focusData from '@/data/focusData'
import leadershipData from '@/data/leadershipData'
import projectsData from '@/data/projectsData'
import siteMetadata from '@/data/siteMetadata'
import { formatDate } from 'pliny/utils/formatDate'

const MAX_POSTS = 3
const hireMeHref = `mailto:${siteMetadata.email}?subject=${encodeURIComponent('Let’s work together')}`

export default function Home({ posts }) {
  return (
    <div className="space-y-24 pb-8 sm:space-y-28">
      <section className="pt-10 sm:pt-16">
        <Image
          src={siteMetadata.siteLogo}
          alt="Saurav Solanki"
          width={112}
          height={112}
          priority
          className="h-28 w-28 rounded-full"
        />
        <h1 className="mt-8 text-balance text-4xl font-semibold leading-[1.1] tracking-tight sm:text-6xl">
          I lead AI agents from design to production.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-600 dark:text-gray-300">
          I’m Saurav, a machine learning engineer in Bangalore with 6+ years in product companies.
          At Sumo Logic I co-led an LLM copilot serving 30K users across 5K enterprise customers,
          and owned the memory, evaluation and cost layers underneath it.
        </p>
        <p className="mt-6 text-lg">
          <Link href={hireMeHref} className="text-link">
            Hire me
          </Link>
          . Always up for good work, and money, of course.
        </p>
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
          <Link href={siteMetadata.linkedin as string} className="text-link">
            LinkedIn
          </Link>
          <Link href={siteMetadata.github as string} className="text-link">
            GitHub
          </Link>
        </div>
      </section>

      <section>
        <h2 className="section-title">Selected work</h2>
        <div className="mt-8">
          {projectsData
            .filter((project) => project.featured)
            .map((project) => (
              <ProjectRow key={project.title} project={project} />
            ))}
        </div>
        <Link href="/projects" className="text-link">
          See all work
        </Link>
      </section>

      <RealProblems />

      <section>
        <h2 className="section-title">How I lead</h2>
        <div className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-3">
          {leadershipData.map(({ title, description }) => (
            <div key={title}>
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-2 text-gray-600 dark:text-gray-300">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="section-title">Experience</h2>
        <ul className="mt-8">
          {experienceData.map(({ company, role, period }) => (
            <li
              key={company}
              className="flex flex-col justify-between gap-x-8 gap-y-1 border-t border-gray-200 py-4 dark:border-gray-800 sm:flex-row sm:items-baseline"
            >
              <div>
                <p className="font-medium">{company}</p>
                <p className="text-gray-600 dark:text-gray-300">{role}</p>
              </div>
              <p className="shrink-0 text-sm text-gray-500 dark:text-gray-400">{period}</p>
            </li>
          ))}
        </ul>
        <Link href="/about" className="text-link mt-4 inline-block">
          More about me
        </Link>
      </section>

      <section>
        <h2 className="section-title">What I work on, and why</h2>
        <p className="mt-4 max-w-2xl text-gray-600 dark:text-gray-300">
          I look for problems where the impact is measurable, the economics work, and someone’s life
          gets better.
        </p>
        <div className="mt-10 space-y-10">
          {focusData.map(({ title, what, why, link }) => (
            <div key={title} className="grid gap-x-10 gap-y-2 sm:grid-cols-[10rem_1fr]">
              <h3 className="font-semibold leading-6">{title}</h3>
              <div>
                <p className="text-gray-600 dark:text-gray-300">{what}</p>
                <p className="mt-3 font-medium">{why}</p>
                {link && (
                  <Link href={link.href} className="text-link mt-3 inline-block">
                    {link.label}
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="section-title">Writing</h2>
        <ul className="mt-8">
          {posts.slice(0, MAX_POSTS).map(({ slug, date, title }) => (
            <li key={slug} className="border-t border-gray-200 dark:border-gray-800">
              <Link
                href={`/blog/${slug}`}
                className="flex flex-col justify-between gap-x-8 gap-y-1 py-4 hover:text-primary-500 sm:flex-row sm:items-baseline"
              >
                <span className="font-medium">{title}</span>
                <time dateTime={date} className="shrink-0 text-sm text-gray-500 dark:text-gray-400">
                  {formatDate(date, siteMetadata.locale)}
                </time>
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/blog" className="text-link mt-4 inline-block">
          All posts
        </Link>
      </section>

      <section>
        <h2 className="section-title">Hire me</h2>
        <p className="mt-4 max-w-2xl text-lg text-gray-600 dark:text-gray-300">
          Got a hard problem in AI agents or production ML?{' '}
          <Link href={hireMeHref} className="text-link">
            Email me
          </Link>
          .
        </p>
      </section>
    </div>
  )
}
