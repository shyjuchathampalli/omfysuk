import Container from "../ui/Container"
import Image from "next/image"

export default function Products() {
  return (
    <section id="products" className="bg-white py-[60px] md:py-[80px] lg:py-[100px] relative">

      <Container>
        <div className="max-w-[1200px] mx-auto">

          {/* ===== HEADER ===== */}
          <div className="text-center mb-[40px] md:mb-[60px]">

            <p className="text-[11px] sm:text-[12px] tracking-[2px] md:tracking-[3px] text-[#A50F1A] font-medium mb-3 md:mb-4">
              OUR PRODUCTS SUITS
            </p>

            <h2 className="
              font-extrabold text-black [font-family:var(--font-sora)]
              tracking-[-0.5px]

              text-[28px] leading-[36px]
              sm:text-[34px] sm:leading-[40px]
              md:text-[40px] md:leading-[46px]
              lg:text-[44px] lg:leading-[50px]
            ">
              Compliance Intelligence Platforms
            </h2>

          </div>

          {/* ===== CARDS ===== */}
          <div className="grid md:grid-cols-2 gap-6 md:gap-8">

            {/* ===== CARD 1 ===== */}
            <div className="bg-[#F9F9F9] rounded-[16px] p-6 sm:p-8 md:p-10 relative border-t-[4px] border-[#E53935]">

              <span className="absolute top-4 md:top-6 right-4 md:right-6 text-[10px] md:text-[11px] px-3 py-[6px] rounded-full bg-[#E53935] text-white font-medium">
                LIVE PRODUCT
              </span>

              <div className="mb-5 md:mb-6">
                <Image
                  src="/eMigrant-logo.png"
                  alt="eMigrant"
                  width={100}
                  height={45}
                />
              </div>

              <p className="
                text-[14px] md:text-[15px]
                leading-[24px] md:leading-[26px]
                text-[#6B7A99]
                mb-6
                max-w-[420px]
              ">
                Sponsor licence compliance platform for UK employers
              </p>

              <ul className="space-y-3 md:space-y-4 mb-6 md:mb-8 text-[14px] md:text-[16px] text-[#3A4660]">
                {[
                  "Right to Work tracking",
                  "COS management",
                  "Visa expiry monitoring",
                  "One-click audit reports",
                  "UKVI compliance dashboard",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">

                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" stroke="#E53935" strokeWidth="2" />
                      <path
                        d="M7 12l3 3 7-7"
                        stroke="#E53935"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>

                    {item}
                  </li>
                ))}
              </ul>

              <a href="https://www.e-migrant.co.uk/" className="text-[#E53935] text-[14px] md:text-[16px] font-medium flex items-center gap-2 cursor-pointer group">
                Know More

                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="transition-transform group-hover:translate-x-1"
                >
                  <path
                    d="M5 12h14M13 6l6 6-6 6"
                    stroke="#E53935"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>

            </div>

            {/* ===== CARD 2 ===== */}
            <div className="bg-[#F9F9F9] rounded-[16px] p-6 sm:p-8 md:p-10 relative border-t-[4px] border-[#D9DDE5]">

              <span className="absolute top-4 md:top-6 right-4 md:right-6 text-[10px] md:text-[11px] px-3 py-[6px] rounded-full bg-[#9AA3B2] text-white font-medium">
                COMING SOON
              </span>

              <div className="w-[48px] h-[48px] md:w-[56px] md:h-[56px] rounded-full bg-[#F5D7D9] flex items-center justify-center mb-5 md:mb-6">
                <Image
                  src="/icon/agentic-icon.png"
                  alt="agentic"
                  width={22}
                  height={22}
                />
              </div>

              <h3 className="
                [font-family:var(--font-sora)] font-semibold text-black mb-3

                text-[20px]
                sm:text-[22px]
                md:text-[24px]
                lg:text-[26px]
              ">
                Agentic AI Solutions
              </h3>

              <p className="
                text-[14px] md:text-[15px]
                leading-[24px] md:leading-[26px]
                text-[#6B7A99]
                mb-6
                max-w-[420px]
              ">
                Autonomous regulatory systems for governance automation
              </p>

              <ul className="space-y-3 md:space-y-4 mb-6 md:mb-8 text-[14px] md:text-[16px] text-[#374151]">
                {[
                  "Governance decision automation",
                  "Housing association compliance",
                  "Regulatory reporting",
                  "Risk Assessment",
                  "Operational process automation",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 opacity-80">
                    <span className="w-[16px] h-[16px] md:w-[18px] md:h-[18px] rounded-full border border-[#9AA3B2]" />
                    {item}
                  </li>
                ))}
              </ul>

              <p className="text-[13px] md:text-[14px] text-[#9AA3B2] flex items-center gap-2">
                In Development
                <Image
                  src="/icon/time-icon.png"
                  alt="time"
                  width={14}
                  height={14}
                />
              </p>

            </div>

          </div>

        </div>
      </Container>

    </section>
  )
}