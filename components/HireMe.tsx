import Link from './Link'
import siteMetadata from '@/data/siteMetadata'

export default function HireMe({ label = 'Hire me' }: { label?: string }) {
  return (
    <Link
      href={`mailto:${siteMetadata.email}?subject=${encodeURIComponent('Let’s work together')}`}
      className="inline-block rounded-lg bg-primary-500 px-5 py-2.5 font-medium text-white transition-opacity hover:opacity-90 dark:text-gray-950"
    >
      {label}
    </Link>
  )
}
