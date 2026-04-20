import Container from "../ui/Container"

export default function AboutOmfys() {
  return (
    <section
      id="about"
      className="bg-[#F2F3FF] py-[70px] md:py-[90px] lg:py-[110px]"
    >
      <Container>
        <div className="grid lg:grid-cols-2 gap-12 md:gap-16 lg:gap-[80px] items-start">

          {/* ===== LEFT CONTENT ===== */}
          <div>

            {/* Label */}
            <p className="text-[11px] sm:text-[12px] tracking-[2px] md:tracking-[3px] text-[#FF3B30] font-medium mb-3 md:mb-4">
              ABOUT OMFYS
            </p>

            {/* Heading */}
            <h2 className="
              font-extrabold tracking-[-0.5px] text-black [font-family:var(--font-sora)]
              text-[26px] leading-[34px]
              sm:text-[32px] sm:leading-[40px]
              md:text-[38px] md:leading-[46px]
              lg:text-[44px] lg:leading-[52px]
              mb-5 md:mb-6
            ">
              We Turn Regulation Into Automation.
            </h2>

            {/* Description */}
            <p className="
              text-[#4B5563]
              text-[14px] leading-[22px]
              sm:text-[15px] sm:leading-[24px]
              md:text-[16px] md:leading-[28px]
              max-w-[560px]
            ">
              OMFYS is a UK-based technology company focused on transforming how
              organisations manage regulatory compliance. We design intelligent
              platforms that convert complex regulatory frameworks into automated,
              real-time decision systems reducing operational risk, eliminating
              manual dependency, and enabling organisations to operate with
              confidence in highly regulated environments.
            </p>

          </div>

          {/* ===== RIGHT SIDE ===== */}
          <div className="relative flex flex-col justify-start lg:items-end">

            {/* ===== FOUNDED TEXT (NO OVERLAP NOW) ===== */}
            <div className="
              text-black opacity-[0.06] font-extrabold select-none
              text-[48px] leading-[50px]
              sm:text-[56px] sm:leading-[56px]
              md:text-[64px] md:leading-[64px]
              lg:text-[70px] lg:leading-[70px]
              text-left lg:text-right
              mb-6
            ">
              Founded <br /> 2025
            </div>

            {/* ===== RED LINE ===== */}
            <div className="w-[2px] h-[40px] md:h-[48px] bg-[#FF3B30] mb-6 md:mb-8 lg:ml-auto" />

            {/* ===== CONTENT ===== */}
            <div className="space-y-8 md:space-y-10 text-left lg:text-right">

              <div>
                <h4 className="
                  [font-family:var(--font-sora)] font-semibold text-black
                  text-[18px] sm:text-[19px] md:text-[20px]
                ">
                  AI-First
                </h4>
                <p className="text-[13px] md:text-[14px] text-[#6B7280]">
                  Platform Architecture
                </p>
              </div>

              <div>
                <h4 className="
                  [font-family:var(--font-sora)] font-semibold text-black
                  text-[18px] sm:text-[19px] md:text-[20px]
                ">
                  Trusted by
                </h4>
                <p className="text-[13px] md:text-[14px] text-[#6B7280]">
                  Compliance Teams
                </p>
              </div>

            </div>

          </div>

        </div>
      </Container>
    </section>
  )
}