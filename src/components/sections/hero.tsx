import Image from "next/image"
import { ArrowRight, Download, Hand } from "lucide-react"
import { contactCta, profile, stats } from "@/app/constants/sections"
import { cn } from "@/lib/utils"

// Esferas que orbitam a foto. As classes ficam literais para o Tailwind encontrá-las.
const orbs = [
  {
    ring: "[--orbit-r:146px] md:[--orbit-r:232px] [--orbit-start:0deg] animate-[orbit_16s_linear_infinite]",
    dot: "size-4 md:size-[22px] bg-brand-blue shadow-[0_0_30px_9px_rgba(125,211,252,0.6)]",
  },
  {
    ring: "[--orbit-r:128px] md:[--orbit-r:206px] [--orbit-start:140deg] animate-[orbit_11s_linear_infinite_reverse]",
    dot: "size-2.5 md:size-3.5 bg-brand-violet shadow-[0_0_22px_6px_rgba(167,139,250,0.6)]",
  },
  {
    ring: "[--orbit-r:160px] md:[--orbit-r:252px] [--orbit-start:250deg] animate-[orbit_24s_linear_infinite]",
    dot: "size-1.5 md:size-2 bg-ink shadow-[0_0_16px_5px_rgba(245,243,255,0.5)]",
  },
]

export function Hero() {
  return (
    <section
      id="inicio"
      className="flex flex-col-reverse items-center gap-10 pb-12 pt-3 text-center md:flex-row md:flex-wrap md:pb-[120px] md:pt-[72px] md:text-left"
    >
      <div className="min-w-0 md:flex-[999_1_520px]">
        <h1 className="text-[38px] font-bold leading-[44px] tracking-[-0.03em] md:text-6xl md:leading-[64px]">
          Olá, eu sou o <span className="text-brand-violet">{profile.firstName}</span>{" "}
          <Hand
            role="img"
            aria-label="Aceno"
            strokeWidth={1.5}
            className="hidden size-12 -translate-y-1.5 align-middle text-brand-blue md:inline"
          />
        </h1>

        <p className="mt-3.5 text-[15px] font-semibold leading-6 text-brand-blue md:mt-[18px] md:text-[17px]">
          {profile.role}
        </p>

        <p className="mx-auto mt-4 max-w-[520px] text-[15px] leading-[25px] text-ink-secondary md:mx-0 md:mt-5 md:text-base md:leading-[26px]">
          {profile.bio}
        </p>

        <div className="mt-[30px] flex flex-col gap-3 md:mt-[34px] md:flex-row md:flex-wrap md:gap-3.5">
          <a href={contactCta.href} className="btn-primary min-h-12 text-[15px]">
            Entre em contato
            <ArrowRight className="size-[17px]" strokeWidth={1.5} aria-hidden="true" />
          </a>
          {profile.cvUrl && (
            <a href={profile.cvUrl} download className="btn-secondary min-h-12 text-[15px]">
              <Download className="size-[17px]" strokeWidth={1.5} aria-hidden="true" />
              Baixar CV
            </a>
          )}
        </div>

        <dl className="mt-10 flex justify-between gap-3 border-y border-line px-2 py-[22px] md:mt-12 md:justify-start md:gap-11 md:border-0 md:p-0">
          {stats.map((stat) => (
            <div key={stat.label} className="flex min-w-0 flex-1 flex-col gap-1 md:flex-none">
              <dt className="order-2 text-[11px] leading-4 text-ink-muted md:text-xs">{stat.label}</dt>
              <dd
                className={cn(
                  "order-1 text-[26px] font-bold leading-[30px] tracking-[-0.02em] md:text-[30px] md:leading-[34px]",
                  stat.highlight ? "text-brand-blue" : "text-brand-violet"
                )}
              >
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="flex min-w-0 justify-center md:flex-[1_1_440px]">
        <div className="group relative flex size-[340px] max-w-full items-center justify-center md:size-[520px]">
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 size-[318px] -translate-x-1/2 -translate-y-1/2 animate-soft-pulse rounded-full border border-dashed border-line-strong/45 md:size-[500px]"
          />

          {orbs.map((orb) => (
            <div key={orb.ring} aria-hidden="true" className="absolute left-1/2 top-1/2 size-0">
              <div className={cn("absolute left-0 top-0", orb.ring)}>
                <span className={cn("absolute block -translate-x-1/2 -translate-y-1/2 rounded-full", orb.dot)} />
              </div>
            </div>
          ))}

          <div className="animate-float">
            <div className="size-[230px] animate-morph bg-brand-gradient-soft p-[5px] shadow-[0_28px_80px_-24px_rgba(124,58,237,0.85)] transition-[transform,box-shadow] duration-500 group-hover:scale-[1.03] group-hover:shadow-[0_32px_90px_-20px_rgba(167,139,250,1)] md:size-[380px] md:p-1.5">
              <div className="relative size-full animate-morph overflow-hidden bg-page">
                <Image
                  src={profile.photo}
                  alt={profile.photoAlt}
                  fill
                  priority
                  quality={90}
                  sizes="(min-width: 768px) 380px, 230px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
