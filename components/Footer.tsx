import Link from './Link'
import siteMetadata from '@/data/siteMetadata'

export default function Footer() {
  return (
    <footer className="mt-20 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-gray-200 py-8 text-sm text-gray-500 dark:border-gray-800 dark:text-gray-400">
      <p>
        © {new Date().getFullYear()} {siteMetadata.author}
      </p>
      <div className="flex gap-5">
        <Link href={`mailto:${siteMetadata.email}`} className="hover:text-primary-500">
          Email
        </Link>
        <Link href={siteMetadata.linkedin as string} className="hover:text-primary-500">
          LinkedIn
        </Link>
        <Link href={siteMetadata.github as string} className="hover:text-primary-500">
          GitHub
        </Link>
      </div>
    </footer>
  )
}
