import Link from './Link'
import type { Project } from '@/data/projectsData'

export default function ProjectRow({ project }: { project: Project }) {
  const { title, org, period, metric, metricLabel, description, why, tags, href } = project

  return (
    <article className="grid gap-x-10 gap-y-4 border-t border-gray-200 py-8 dark:border-gray-800 sm:grid-cols-[10rem_1fr]">
      <div>
        <p className="whitespace-nowrap text-3xl font-semibold tracking-tight text-primary-500">
          {metric}
        </p>
        <p className="mt-1 text-sm leading-5 text-gray-500 dark:text-gray-400">{metricLabel}</p>
      </div>
      <div>
        <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          {org}, {period}
        </p>
        <p className="mt-3 text-gray-600 dark:text-gray-300">{description}</p>
        <p className="mt-3 font-medium text-gray-900 dark:text-gray-100">{why}</p>
        <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">{tags.join(', ')}</p>
        {href && (
          <Link
            href={href}
            className="text-link mt-3 inline-block"
            aria-label={`Read more: ${title}`}
          >
            Read the write-up
          </Link>
        )}
      </div>
    </article>
  )
}
