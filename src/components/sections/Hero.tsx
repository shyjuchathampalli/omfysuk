import Container from "../ui/Container"

export default function Hero() {
  return (
    <section
      id="home"
      className="relative bg-[var(--bg-dark)] text-white pt-[120px] md:pt-[140px] pb-[100px] md:pb-[160px] overflow-hidden"
    >
      {/* ===== BACKGROUND ===== */}

      <div className="absolute inset-0 bg-[var(--bg-dark)]" />

      <div className="absolute left-0 w-full h-[600px] bg-[url('/hero/gradient-top.png')] bg-cover bg-[center_top] opacity-20 pointer-events-none" />

      <div className="absolute -top-[100px] inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[url('/hero/grid.png')] bg-[center_top] bg-no-repeat bg-cover opacity-[0.18]" />
      </div>

      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1280px] h-[260px] bg-[url('/hero/bottom-grid.png')] bg-contain bg-no-repeat bg-bottom opacity-20 pointer-events-none" />

      {/* ===== CONTENT ===== */}
      <div className="relative z-10">
        <Container>
          <div className="text-center max-w-[1056px] mx-auto">

            {/* ===== HEADING ===== */}
            <h1
              className="
              pt-10 md:pt-20
              font-extrabold [font-family:var(--font-sora)]
              tracking-[-0.5px] md:tracking-[-1px]

              text-[34px] leading-[42px]
              sm:text-[44px] sm:leading-[52px]
              md:text-[56px] md:leading-[64px]
              lg:text-[70px] lg:leading-[68px]
            "
            >
              AI Platform for{" "}
              <span className="text-[var(--primary)]">
                Regulatory Compliance
              </span>{" "}
              in the UK
            </h1>

            {/* ===== SUBTEXT ===== */}
            <p
              className="
              mt-6 md:mt-8
              text-[15px] leading-[24px]
              sm:text-[16px] sm:leading-[26px]
              md:text-[18px] md:leading-[30px]

              text-[var(--text-muted)]
              max-w-[720px] mx-auto
            "
            >
              OMFYS builds intelligent platforms that automate governance,
              regulatory decision-making, and operational compliance across
              regulated sectors.
            </p>

            {/* ===== BUTTONS ===== */}
            <div
              className="
              mt-8 md:mt-12
              flex flex-col sm:flex-row
              justify-center items-center
              gap-4 sm:gap-6
            "
            >
              <button className="
                w-full sm:w-auto
                bg-[var(--primary)]
                [font-family:var(--font-sora)]
                text-white
                px-8 md:px-10
                py-[14px] md:py-[16px]
                rounded-full
                text-[14px] md:text-[16px]
                font-medium
                hover:opacity-90 transition
              ">
                Explore Platforms
              </button>

              <button className="
                w-full sm:w-auto
                border border-white/20
                [font-family:var(--font-sora)]
                text-white
                px-8 md:px-10
                py-[14px] md:py-[16px]
                rounded-full
                text-[14px] md:text-[16px]
                font-medium
                hover:bg-white/10 transition
              ">
                Book a Strategy Call
              </button>
            </div>

          </div>
        </Container>
      </div>
    </section>
  )
}