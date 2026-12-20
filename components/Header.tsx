import siteMetadata from '@/data/siteMetadata'
import headerNavLinks from '@/data/headerNavLinks'
import Link from './Link'
import MobileNav from './MobileNav'
import ThemeSwitch from './ThemeSwitch'
import SearchButton from './SearchButton'

const Header = () => (
  <header className="flex w-full items-center justify-between py-8">
    <Link href="/" className="font-semibold tracking-tight hover:text-primary-500">
      {siteMetadata.headerTitle}
    </Link>
    <div className="flex items-center space-x-5 leading-5">
      <nav className="hidden items-center space-x-6 sm:flex">
        {headerNavLinks
          .filter((link) => link.href !== '/')
          .map((link) => (
            <Link
              key={link.title}
              href={link.href}
              className="text-gray-600 hover:text-primary-500 dark:text-gray-300 dark:hover:text-primary-400"
            >
              {link.title}
            </Link>
          ))}
      </nav>
      <SearchButton />
      <ThemeSwitch />
      <MobileNav />
    </div>
  </header>
)

export default Header
