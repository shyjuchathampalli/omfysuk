import Container from "../ui/Container"
import Image from "next/image"

export default function Products() {
  return (
    <section id="products" className="bg-white py-[100px] relative">

      <Container>
        <div className="max-w-[1200px] mx-auto">

          {/* ===== HEADER ===== */}
          <div className="text-center mb-[60px]">

            <p className="text-[12px] tracking-[3px] text-[#A50F1A] font-medium mb-4">
              OUR PRODUCTS SUITS
            </p>

            <h2 className="text-[40px] md:text-[44px] font-extrabold text-black tracking-[-0.5px] [font-family:var(--font-sora)]">
              Compliance Intelligence Platforms
            </h2>

          </div>

          {/* ===== CARDS ===== */}
          <div className="grid md:grid-cols-2 gap-8">

            {/* ===== CARD 1 ===== */}
            <div className="bg-[#F9F9F9] rounded-[16px] p-10 relative border-t-[4px] border-[#E53935]">

              {/* Badge */}
              <span className="absolute top-6 right-6 text-[11px] px-3 py-[6px] rounded-full bg-[#E53935] text-white font-medium">
                LIVE PRODUCT
              </span>

              {/* Logo */}
              <div className="mb-6">
                <Image
                  src="/eMigrant-logo.png"
                  alt="eMigrant"
                  width={110}
                  height={50}
                />
              </div>

              {/* Description */}
              <p className="text-[15px] text-[#6B7A99] leading-[26px] mb-6 max-w-[420px]">
                Sponsor licence compliance platform for UK employers
              </p>

              {/* Features */}
              <ul className="space-y-4 mb-8 text-[16px] text-[#3A4660]">
                {[
                  "Right to Work tracking",
                  "COS management",
                  "Visa expiry monitoring",
                  "One-click audit reports",
                  "UKVI compliance dashboard",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">

                    {/* CHECK ICON */}
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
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

              {/* CTA */}
              <a className="text-[#E53935] text-[16px] font-medium flex items-center gap-2 cursor-pointer group">
                Know More

                {/* ARROW ICON */}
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
            <div className="bg-[#F9F9F9] rounded-[16px] p-10 relative border-t-[4px] border-[#D9DDE5]">

              {/* Badge */}
              <span className="absolute top-6 right-6 text-[11px] px-3 py-[6px] rounded-full bg-[#9AA3B2] text-white font-medium">
                COMING SOON
              </span>

              {/* ICON CIRCLE */}
              <div className="w-[56px] h-[56px] rounded-full bg-[#F5D7D9] flex items-center justify-center mb-6">

                <Image
                  src="/icon/agentic-icon.png"
                  alt="agentic"
                  width={24}
                  height={24}
                />

              </div>

              {/* Title */}
              <h3 className="text-[26px] [font-family:var(--font-sora)] font-semibold text-black mb-3">
                Agentic AI Solutions
              </h3>

              {/* Description */}
              <p className="text-[15px] text-[#6B7A99] leading-[26px] mb-6 max-w-[420px]">
                Autonomous regulatory systems for governance automation
              </p>

              {/* Features */}
              <ul className="space-y-4 mb-8 text-[16px] text-[#374151]">
                {[
                  "Governance decision automation",
                  "Housing association compliance",
                  "Regulatory reporting",
                  "Risk Assessment",
                  "Operational process automation",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 opacity-80">

                    {/* EMPTY CIRCLE */}
                    <span className="w-[18px] h-[18px] rounded-full border border-[#9AA3B2]" />

                    {item}
                  </li>
                ))}
              </ul>

              {/* FOOTER */}
              <p className="text-[14px] text-[#9AA3B2] flex items-center gap-2">

                In Development

                <Image
                  src="/icon/time-icon.png"
                  alt="time"
                  width={16}
                  height={16}
                />

              </p>

            </div>

          </div>

        </div>
      </Container>

    </section>
  )
}