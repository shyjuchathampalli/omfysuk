import Container from "../ui/Container"
import Image from "next/image"
import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-[#0B1D3A] text-white pt-[70px] md:pt-[80px] lg:pt-[90px] pb-[30px] md:pb-[40px]">

      <Container>
        <div className="max-w-[1200px] mx-auto">

          {/* ===== TOP ===== */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12">

            {/* BRAND */}
            <div>

              <Link href="/" className="flex items-center gap-3 mb-5 md:mb-6">
                <Image
                  src="/logo.png"
                  alt="OMFYS Logo"
                  width={28}
                  height={28}
                  className="object-contain"
                />
                <span className="font-heading text-[16px] md:text-[18px] font-semibold text-white tracking-wide">
                  OMFYS
                </span>
              </Link>

              {/* TEXT */}
              <p className="
                text-[#8FA2C9]

                text-[13px] leading-[22px]
                md:text-[14px] md:leading-[24px]

                max-w-[260px]
              ">
                Engineering the future of enterprise compliance through
                structural intelligence and agentic AI systems.
              </p>

              {/* SOCIAL */}
              <div className="mt-5 md:mt-6">
                <a
                  href="https://www.linkedin.com/company/omfys-technologies-uk-ltd/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="w-[36px] h-[36px] md:w-[38px] md:h-[38px] rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition cursor-pointer">

                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="text-white"
                    >
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 
                      5v14c0 2.761 2.239 5 5 
                      5h14c2.761 0 5-2.239 
                      5-5v-14c0-2.761-2.239-5-5-5zm-11 
                      19h-3v-10h3v10zm-1.5-11.268c-.966 
                      0-1.75-.79-1.75-1.764s.784-1.764 
                      1.75-1.764 1.75.79 1.75 
                      1.764-.784 1.764-1.75 
                      1.764zm13.5 11.268h-3v-5.604c0-1.337-.027-3.06-1.865-3.06-1.867 
                      0-2.153 1.459-2.153 
                      2.963v5.701h-3v-10h2.881v1.367h.041c.401-.761 
                      1.381-1.561 2.845-1.561 
                      3.044 0 3.605 2.003 3.605 
                      4.604v5.59z"/>
                    </svg>

                  </div>
                </a>
              </div>

            </div>

            {/* PRODUCTS */}
            <div>
              <h4 className="
                text-white [font-family:var(--font-sora)] font-semibold
                text-[13px] md:text-[14px]
                mb-4 md:mb-5
              ">
                Products
              </h4>

              <ul className="space-y-2 md:space-y-3 text-[#8FA2C9] text-[13px] md:text-[14px]">
                <a
                  href="https://www.e-migrant.co.uk/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition"
                >
                  eMigrant
                </a>
                <li className="hover:text-white cursor-pointer transition">Crest.AI</li>
              </ul>
            </div>

            {/* COMPANY */}
            <div>
              <h4 className="
                text-white [font-family:var(--font-sora)] font-semibold
                text-[13px] md:text-[14px]
                mb-4 md:mb-5
              ">
                Company
              </h4>

              <ul className="space-y-2 md:space-y-3 text-[#8FA2C9] text-[13px] md:text-[14px]">
                <li className="hover:text-white cursor-pointer transition">About Us</li>
                <li className="hover:text-white cursor-pointer transition">Our Story</li>
                <li className="hover:text-white cursor-pointer transition">Careers</li>
                <li className="hover:text-white cursor-pointer transition">Contact</li>
              </ul>
            </div>

            {/* LEGAL */}
            <div>
              <h4 className="
                text-white [font-family:var(--font-sora)] font-semibold
                text-[13px] md:text-[14px]
                mb-4 md:mb-5
              ">
                Legal
              </h4>

              <ul className="space-y-2 md:space-y-3 text-[#8FA2C9] text-[13px] md:text-[14px]">
                <li className="hover:text-white cursor-pointer transition">Privacy Policy</li>
                <li className="hover:text-white cursor-pointer transition">Terms of Service</li>
                <li className="hover:text-white cursor-pointer transition">Cookie Policy</li>
                <li className="hover:text-white cursor-pointer transition">Security</li>
              </ul>
            </div>

          </div>

          {/* ===== DIVIDER ===== */}
          <div className="
            border-t border-white/10
            mt-12 md:mt-[60px] lg:mt-[70px]
            pt-5 md:pt-6

            flex flex-col md:flex-row
            justify-between items-center
            gap-3 md:gap-4
          ">

            {/* LEFT */}
            <p className="text-[#7C8DB5] text-[11px] md:text-[12px] tracking-wide text-center md:text-left">
              © 2026 OMFYS TECHNOLOGIES UK LTD. ALL RIGHTS RESERVED.
            </p>

            {/* RIGHT */}
            <div className="
              flex flex-wrap justify-center md:justify-end
              gap-4 md:gap-8
              text-[#7C8DB5]
              text-[11px] md:text-[12px]
              tracking-wide hidden
            ">
              <span>ISO 27001 CERTIFIED</span>
              <span>UK DATA SOVEREIGN</span>
            </div>

          </div>

        </div>
      </Container>

    </footer>
  )
}