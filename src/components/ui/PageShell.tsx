import { ReactNode } from 'react'

type PageShellProps = {
  children: ReactNode
}

export function PageShell({ children }: PageShellProps) {
  return (
    <div className="mx-auto w-full max-w-[1200px] px-6 pt-12 pb-14 md:px-8 md:pt-20 md:pb-16">
      {children}
    </div>
  )
}