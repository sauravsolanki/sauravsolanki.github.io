import RealProblems from '@/components/RealProblems'
import Link from '@/components/Link'
import ProjectRow from '@/components/ProjectRow'
import openSourceData from '@/data/openSourceData'
import projectsData from '@/data/projectsData'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({ title: 'Work' })

export default function Projects() {
  return (
    <div className="space-y-24 pb-8 pt-10">
      <section>
        <h1 className="page-title">Work</h1>
        <p className="mt-4 max-w-2xl text-lg text-gray-600 dark:text-gray-300">
          What I built, what changed because of it, and why it was worth doing.
        </p>
        <div className="mt-12">
          {projectsData.map((project) => (
            <ProjectRow key={project.title} project={project} />
          ))}
        </div>
      </section>

      <RealProblems />

      <section>
        <h2 className="section-title">On GitHub</h2>
        <ul className="mt-8">
          {openSourceData.map(({ name, description, href }) => (
            <li
              key={name}
              className="grid gap-x-10 gap-y-1 border-t border-gray-200 py-4 dark:border-gray-800 sm:grid-cols-[14rem_1fr]"
            >
              <div>
                <Link href={href} className="text-link">
                  {name}
                </Link>
              </div>
              <p className="text-gray-600 dark:text-gray-300">{description}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
