// Manchas de luz violeta e azul ao fundo da página. Puramente decorativas.
const glows = [
  "-top-[280px] -right-[220px] size-[900px] bg-[radial-gradient(circle,rgba(124,58,237,0.42)_0%,rgba(37,99,235,0.18)_42%,transparent_70%)]",
  "top-[1600px] -left-[340px] size-[760px] bg-[radial-gradient(circle,rgba(37,99,235,0.24)_0%,transparent_68%)]",
  "top-[3200px] -right-[300px] size-[820px] bg-[radial-gradient(circle,rgba(124,58,237,0.26)_0%,transparent_68%)]",
  "top-[4700px] -left-[280px] size-[780px] bg-[radial-gradient(circle,rgba(37,99,235,0.22)_0%,transparent_68%)]",
]

export function BackgroundGlows() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {glows.map((className) => (
        <div key={className} className={`absolute rounded-full ${className}`} />
      ))}
    </div>
  )
}
