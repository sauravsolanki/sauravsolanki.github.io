import { ReactNode } from 'react'
import { CoreContent } from 'pliny/utils/contentlayer'
import type { Blog, Authors } from 'contentlayer/generated'
import Comments from '@/components/Comments'
import Link from '@/components/Link'
import PageTitle from '@/components/PageTitle'
import Tag from '@/components/Tag'
import siteMetadata from '@/data/siteMetadata'
import ScrollTopAndComment from '@/components/ScrollTopAndComment'

const editUrl = (path) => `${siteMetadata.siteRepo}/blob/main/data/${path}`

const postDateTemplate: Intl.DateTimeFormatOptions = {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
}

interface LayoutProps {
  content: CoreContent<Blog>
  authorDetails: CoreContent<Authors>[]
  next?: { path: string; title: string }
  prev?: { path: string; title: string }
  children: ReactNode
}

export default function PostLayout({ content, next, prev, children }: LayoutProps) {
  const { filePath, path, slug, date, title, tags } = content
  const basePath = path.split('/')[0]

  return (
    <article className="pt-10">
      <ScrollTopAndComment />
      <header>
        <time dateTime={date} className="text-sm text-gray-500 dark:text-gray-400">
          {new Date(date).toLocaleDateString(siteMetadata.locale, postDateTemplate)}
        </time>
        <div className="mt-2">
          <PageTitle>{title}</PageTitle>
        </div>
        {tags && (
          <div className="mt-4 flex flex-wrap">
            {tags.map((tag) => (
              <Tag key={tag} text={tag} />
            ))}
          </div>
        )}
      </header>
      <div className="post-body prose max-w-none pb-10 pt-8 dark:prose-invert">{children}</div>
      <Link href={editUrl(filePath)} className="text-link text-sm">
        View on GitHub
      </Link>
      {siteMetadata.comments && (
        <div className="py-8 text-center text-gray-700 dark:text-gray-300" id="comment">
          <Comments slug={slug} />
        </div>
      )}
      <nav className="mt-8 flex flex-col gap-4 border-t border-gray-200 pt-8 dark:border-gray-800 sm:flex-row sm:justify-between">
        {prev?.path && (
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Previous</p>
            <Link href={`/${prev.path}`} className="text-link">
              {prev.title}
            </Link>
          </div>
        )}
        {next?.path && (
          <div className="sm:ml-auto sm:text-right">
            <p className="text-sm text-gray-500 dark:text-gray-400">Next</p>
            <Link href={`/${next.path}`} className="text-link">
              {next.title}
            </Link>
          </div>
        )}
      </nav>
      <Link href={`/${basePath}`} className="text-link mt-8 inline-block text-sm">
        Back to all posts
      </Link>
    </article>
  )
}
