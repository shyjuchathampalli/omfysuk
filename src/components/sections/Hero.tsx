import Container from "../ui/Container"

export default function Hero() {
  return (
    <section id="home" className="relative bg-[var(--bg-dark)] text-white pt-[140px] pb-[160px] overflow-hidden">

      {/* ===== BACKGROUND ===== */}

      {/* Base */}
      <div className="absolute inset-0 bg-[var(--bg-dark)]" />

      {/* Top subtle gradient */}
      <div className="absolute left-0 w-full h-[600px] bg-[url('/hero/gradient-top.png')] bg-cover bg-[center_top] opacity-20 pointer-events-none" />

      {/* Main grid (light, full section) */}
      <div className="absolute -top-[100px] inset-0 pointer-events-none">
    <div className="absolute inset-0 bg-[url('/hero/grid.png')] bg-[center_top] bg-no-repeat bg-cover opacity-[0.18]" />
  </div>

      {/* Bottom perspective grid (IMPORTANT - your missing piece) */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1280px] h-[260px] bg-[url('/hero/bottom-grid.png')] bg-contain bg-no-repeat bg-bottom opacity-20 pointer-events-none" />

      {/* ===== CONTENT ===== */}
      <div className="relative z-10">
        <Container>
          <div className="text-center max-w-[1056px] mx-auto">

            {/* Heading */}
            <h1 className="text-[70px] pt-20 leading-[68px] tracking-[-1px] font-extrabold [font-family:var(--font-sora)]">
              AI Platform for{" "}
              <span className="text-[var(--primary)]">
                Regulatory Compliance
              </span>{" "}
              in the UK
            </h1>

            {/* Subheading (FIXED) */}
            <p className="mt-8 text-[18px] text-[var(--text-muted)] leading-[30px] max-w-[720px] mx-auto">
              OMFYS builds intelligent platforms that automate <br />governance,
              regulatory decision-making, and operational<br /> compliance across
              regulated sectors.
            </p>

            {/* Buttons (spacing FIXED) */}
            <div className="mt-12 flex justify-center gap-6">

              <button className="bg-[var(--primary)] [font-family:var(--font-sora)] text-white px-10 py-[16px] rounded-full text-[16px] font-medium hover:opacity-90 transition">
                Explore Platforms
              </button>

              <button className="border border-white/20 [font-family:var(--font-sora)] text-white px-10 py-[16px] rounded-full text-[16px] font-medium hover:bg-white/10 transition">
                Book a Strategy Call
              </button>

            </div>

          </div>
        </Container>
      </div>

    </section>
  )
}