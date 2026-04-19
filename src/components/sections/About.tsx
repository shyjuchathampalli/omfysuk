import Container from "../ui/Container"

export default function AboutOmfys() {
  return (
    <section id="about" className="bg-[#F2F3FF] py-[110px] relative overflow-hidden">

      <Container>
        <div className="grid md:grid-cols-2 gap-[80px] items-start relative">

          {/* ===== LEFT CONTENT ===== */}
          <div>

            {/* Label */}
            <p className="text-[12px] tracking-[3px] text-[#FF3B30] font-medium mb-4">
              ABOUT OMFYS
            </p>

            {/* Heading */}
            <h2 className="text-[44px] leading-[52px] font-extrabold tracking-[-0.5px] text-black [font-family:var(--font-sora)] mb-6">
              We Turn Regulation <br /> Into Automation.
            </h2>

            {/* Description */}
            <p className="text-[16px] leading-[28px] text-[#4B5563] max-w-[560px]">
              OMFYS is a UK-based technology company focused on transforming how
              organisations manage regulatory compliance. We design intelligent
              platforms that convert complex regulatory frameworks into automated,
              real-time decision systems reducing operational risk, eliminating
              manual dependency, and enabling organisations to operate with
              confidence in highly regulated environments.
            </p>

          </div>

          {/* ===== RIGHT SIDE ===== */}
          <div className="relative min-h-[320px] flex flex-col items-end text-right">

            {/* ===== FOUNDED TEXT ===== */}
            <div className="text-[70px] leading-[70px] font-extrabold text-black opacity-[0.04] select-none">
                Founded <br /> 2025
            </div>

            {/* ===== RED LINE ===== */}
            <div className="w-[2px] h-[48px] bg-[#FF3B30] my-6" />

            {/* ===== CONTENT ===== */}
            <div className="space-y-10">

                <div>
                <h4 className="text-[20px] [font-family:var(--font-sora)] font-semibold text-black">
                    AI-First
                </h4>
                <p className="text-[14px] text-[#6B7280]">
                    Platform Architecture
                </p>
                </div>

                <div>
                <h4 className="text-[20px] [font-family:var(--font-sora)] font-semibold text-black">
                    Trusted by
                </h4>
                <p className="text-[14px] text-[#6B7280]">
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