interface SectionHeaderProps {
  label: string
  title: string
  subtitle?: string
  align?: "left" | "center"
  dark?: boolean
}

export function SectionHeader({ label, title, subtitle, align = "left", dark = false }: SectionHeaderProps) {
  const base = dark ? "text-white" : "text-foreground"
  const muted = dark ? "text-white/30" : "text-muted-foreground/50"
  const sub = dark ? "text-white/40" : "text-muted-foreground"
  const line = dark ? "bg-white/[0.06]" : "bg-border"

  return (
    <div className={`scroll-reveal mb-16 md:mb-20 ${align === "center" ? "text-center" : ""}`}>
      {/* Label with lines */}
      <div className={`mb-6 flex items-center gap-5 ${align === "center" ? "justify-center" : ""}`}>
        {align === "center" && <div className={`hidden h-px w-16 md:block ${line}`} />}
        <span className={`text-[10px] font-medium uppercase tracking-[0.35em] ${muted}`}>
          {label}
        </span>
        <div className={`h-px flex-1 ${line} ${align === "center" ? "hidden md:block max-w-16" : ""}`} />
      </div>

      <h2 className={`font-serif text-3xl font-bold leading-[1.1] tracking-tight md:text-4xl lg:text-[3.25rem] text-balance ${base}`}>
        {title}
      </h2>

      {subtitle && (
        <p className={`mt-5 text-[15px] leading-relaxed ${sub} ${align === "center" ? "mx-auto max-w-xl" : "max-w-2xl"}`}>
          {subtitle}
        </p>
      )}
    </div>
  )
}
