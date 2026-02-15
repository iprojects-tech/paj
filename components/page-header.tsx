interface PageHeaderProps {
  title: string
  subtitle?: string
  number?: string
  image?: string
}

export function PageHeader({ title, subtitle, number, image }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-[#0c0f14] px-6 pb-20 pt-32 md:px-12 md:pb-24 md:pt-44">
      {/* Optional background image */}
      {image && (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image}
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-10"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c0f14] via-[#0c0f14]/80 to-transparent" />
        </>
      )}

      <div className="relative mx-auto max-w-7xl">
        {/* Top label */}
        <div className="mb-8 flex items-center gap-5">
          {number && (
            <span className="text-[10px] font-medium uppercase tracking-[0.35em] text-white/20">
              {number}
            </span>
          )}
          <div className="h-px flex-1 bg-white/[0.06]" />
        </div>

        <h1 className="font-serif text-5xl font-bold leading-[1.05] tracking-tight text-white md:text-6xl lg:text-7xl text-balance">
          {title}
        </h1>

        {subtitle && (
          <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-white/35">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  )
}
