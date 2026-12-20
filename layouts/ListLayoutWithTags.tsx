/* eslint-disable jsx-a11y/anchor-is-valid */
'use client'

import { usePathname } from 'next/navigation'
import { formatDate } from 'pliny/utils/formatDate'
import { CoreContent } from 'pliny/utils/contentlayer'
import type { Blog } from 'contentlayer/generated'
import Link from '@/components/Link'
import Tag from '@/components/Tag'
import siteMetadata from '@/data/siteMetadata'

interface PaginationProps {
  totalPages: number
  currentPage: number
}
interface ListLayoutProps {
  posts: CoreContent<Blog>[]
  title: string
  initialDisplayPosts?: CoreContent<Blog>[]
  pagination?: PaginationProps
}

function Pagination({ totalPages, currentPage }: PaginationProps) {
  const pathname = usePathname()
  const basePath = pathname.split('/')[1]
  const prevPage = currentPage - 1 > 0
  const nextPage = currentPage + 1 <= totalPages

  return (
    <div className="space-y-2 pb-8 pt-6 md:space-y-5">
      <nav className="flex justify-between">
        {!prevPage && (
          <button className="cursor-auto disabled:opacity-50" disabled={!prevPage}>
            Previous
          </button>
        )}
        {prevPage && (
          <Link
            href={currentPage - 1 === 1 ? `/${basePath}/` : `/${basePath}/page/${currentPage - 1}`}
            rel="prev"
          >
            Previous
          </Link>
        )}
        <span>
          {currentPage} of {totalPages}
        </span>
        {!nextPage && (
          <button className="cursor-auto disabled:opacity-50" disabled={!nextPage}>
            Next
          </button>
        )}
        {nextPage && (
          <Link href={`/${basePath}/page/${currentPage + 1}`} rel="next">
            Next
          </Link>
        )}
      </nav>
    </div>
  )
}

export default function ListLayoutWithTags({
  posts,
  title,
  initialDisplayPosts = [],
  pagination,
}: ListLayoutProps) {
  const displayPosts = initialDisplayPosts.length > 0 ? initialDisplayPosts : posts

  return (
    <div className="pb-8 pt-10">
      <div className="flex items-baseline justify-between gap-6">
        <h1 className="page-title">{title}</h1>
        <Link href="/tags" className="text-link shrink-0">
          Browse tags
        </Link>
      </div>
      <ul className="mt-12">
        {displayPosts.map(({ path, date, title, summary, tags }) => (
          <li key={path} className="border-t border-gray-200 py-8 dark:border-gray-800">
            <article>
              <time
                dateTime={date}
                className="text-sm text-gray-500 dark:text-gray-400"
                suppressHydrationWarning
              >
                {formatDate(date, siteMetadata.locale)}
              </time>
              <h2 className="mt-1 text-xl font-semibold tracking-tight">
                <Link href={`/${path}`} className="hover:text-primary-500">
                  {title}
                </Link>
              </h2>
              <p className="mt-2 text-gray-600 dark:text-gray-300">{summary}</p>
              <div className="mt-3 flex flex-wrap">
                {tags?.map((tag) => <Tag key={tag} text={tag} />)}
              </div>
            </article>
          </li>
        ))}
      </ul>
      {pagination && pagination.totalPages > 1 && (
        <Pagination currentPage={pagination.currentPage} totalPages={pagination.totalPages} />
      )}
    </div>
  )
}
