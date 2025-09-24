import { ReactNode } from "react"

type ContainerProps = {
  children: ReactNode
  className?: string
  as?: keyof JSX.IntrinsicElements
}

const base =
  "mx-auto w-full px-4 sm:px-6 lg:px-8 xl:px-12 2xl:max-w-[1440px] transition-all duration-300"
const spacing =
  "pt-5 pb-8 sm:pt-8 sm:pb-12 md:pt-12 md:pb-20"
const theme =
  "bg-gradient-to-br from-white/100 via-blue-50/80 to-accent-50/70 dark:from-neutral-900 dark:via-blue-950/90 dark:to-accent-950/70 rounded-2xl shadow-[0_8px_32px_0_rgba(18,59,187,0.08)]"

function Container({
  children,
  className = "",
  as: Tag = "section",
}: ContainerProps) {
  return (
    <Tag
      className={[
        base,
        spacing,
        theme,
        "backdrop-blur-[1.5px] border border-blue-100/20 dark:border-blue-800/30",
        className,
      ].join(" ")}
      aria-label="Section Container"
    >
      {children}
    </Tag>
  )
}

export default Container