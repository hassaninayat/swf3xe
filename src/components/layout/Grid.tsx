import React from "react"

export type GridProps = {
  /** Number of columns at each breakpoint.
   * Example: { base: 1, sm: 2, md: 3, lg: 4, xl: 6 }
   */
  columns?: Partial<{
    base: number
    sm: number
    md: number
    lg: number
    xl: number
  }>
  /** Vertical gap between grid items. Tailwind spacing tokens or unit, default "8" */
  gapY?: string
  /** Horizontal gap between grid items. Tailwind spacing tokens or unit, default "8" */
  gapX?: string
  /** Add class to individual grid items */
  itemClassName?: string
  /** Grid children nodes */
  children: React.ReactNode
  /** Custom class for grid container */
  className?: string
  /** ARIA label for grid container, default "Content grid" */
  "aria-label"?: string
}

const defaultCols = {
  base: 1,
  sm: 2,
  md: 3,
  lg: 4,
  xl: 4,
}

function colClassFromNum(num?: number) {
  if (!num || num < 1) return ""
  return `grid-cols-${num}`
}

const Grid: React.FC<GridProps> = ({
  columns,
  gapY = "8",
  gapX = "8",
  itemClassName = "",
  children,
  className = "",
  "aria-label": ariaLabel = "Content grid",
}) => {
  // responsive columns with tailwind
  const cols = { ...defaultCols, ...columns }
  // tailwind will remove unused classes in production, so enumerate possible class outputs
  // see https://tailwindcss.com/docs/content-configuration#dynamic-class-names
  const gridColClasses = [
    `grid`,
    `grid-cols-${cols.base}`,
    cols.sm ? `sm:grid-cols-${cols.sm}` : "",
    cols.md ? `md:grid-cols-${cols.md}` : "",
    cols.lg ? `lg:grid-cols-${cols.lg}` : "",
    cols.xl ? `xl:grid-cols-${cols.xl}` : "",
  ]
    .filter(Boolean)
    .join(" ")

  // gaps
  const gridGap = `gap-y-${gapY} gap-x-${gapX}`

  // light glass, dark glass background for added depth and creativity
  const creativeBg =
    "backdrop-blur-xl bg-white/60 dark:bg-blue-900/60 border border-blue-300/20 dark:border-blue-800/30 shadow-2xl shadow-blue-600/10 rounded-xl transition-all duration-300"

  const classes = [
    gridColClasses,
    gridGap,
    creativeBg,
    className,
  ].join(" ")

  // add advanced keyboard grid navigation for accessibility
  // not required here but grid+aria-grid can enhance navigation if needed

  // wrap each child with consistent outer for uniform grid spacing if itemClass specified
  const wrappedChildren = React.Children.map(children, child =>
    !!itemClassName
      ? (
        <div className={itemClassName}>
          {child}
        </div>
      )
      : child
  )

  return (
    <section
      className={classes}
      aria-label={ariaLabel}
      role="grid"
      tabIndex={-1}
    >
      {wrappedChildren}
    </section>
  )
}

export default Grid