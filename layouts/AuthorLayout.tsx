import { ReactNode } from 'react'
import type { Authors } from 'contentlayer/generated'
import Image from '@/components/Image'
import Link from '@/components/Link'

interface Props {
  children: ReactNode
  content: Omit<Authors, '_id' | '_raw' | 'body'>
}

export default function AuthorLayout({ children, content }: Props) {
  const { name, avatar, occupation, email, linkedin, github } = content

  return (
    <div className="pb-8 pt-10">
      <h1 className="page-title">About</h1>
      <div className="mt-10 flex items-center gap-5">
        {avatar && (
          <Image
            src={avatar}
            alt=""
            width={72}
            height={72}
            className="h-[72px] w-[72px] rounded-full"
          />
        )}
        <div>
          <p className="font-semibold">{name}</p>
          <p className="text-gray-500 dark:text-gray-400">{occupation}</p>
          <div className="mt-1 flex gap-4 text-sm">
            {email && (
              <Link href={`mailto:${email}`} className="text-link">
                Email
              </Link>
            )}
            {linkedin && (
              <Link href={linkedin} className="text-link">
                LinkedIn
              </Link>
            )}
            {github && (
              <Link href={github} className="text-link">
                GitHub
              </Link>
            )}
          </div>
        </div>
      </div>
      <div className="prose mt-10 max-w-2xl dark:prose-invert">{children}</div>
    </div>
  )
}
