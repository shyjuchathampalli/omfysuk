import Container from "../ui/Container"
import Image from "next/image"

const capabilities = [
  {
    title: "AI-Powered Decision Engine",
    desc: "Automated compliance decisions driven by real-time UK regulatory data reducing manual review time by up to 80%.",
    icon: "/icon/bot-icon.png",
  },
  {
    title: "Real-Time Regulatory Mapping",
    desc: "Every rule change from UKVI, HMRC, and sector regulators is reflected in platform logic within 48 hours automatically.",
    icon: "/icon/growth-icon.png",
  },
  {
    title: "Automated Evidence Collection",
    desc: "RTW checks, COS tracking, payslip validation all collected, and verified audit-ready without manual input.",
    icon: "/icon/automate-icon.png",
  },
  {
    title: "Proactive Risk Alerting",
    desc: "Visa expiry, absence thresholds, salary compliance gaps flagged before they become UKVI enforcement issues.",
    icon: "/icon/risk-icon.png",
  },
  {
    title: "Multi-Framework",
    desc: "One platform handles Skilled Worker, Global Talent, Care Sector, and Housing Association compliance simultaneously.",
    icon: "/icon/framework-icon.png",
  },
  {
    title: "Integrations Ready",
    desc: "Connects with your existing HR, payroll, and document management systems no rip-and-replace required.",
    icon: "/icon/integrate-icon.png",
  },
]

export default function Capabilities() {
  return (
    <section
      id="solutions"
      className="bg-[var(--bg-dark)] py-[70px] md:py-[100px] lg:py-[120px] text-white"
    >
      <Container>
        <div className="max-w-[1200px] mx-auto">

          {/* ===== HEADER ===== */}
          <div className="text-center mb-[50px] md:mb-[70px] lg:mb-[80px]">

            <p className="text-[11px] sm:text-[12px] tracking-[2px] md:tracking-[3px] text-[#FF3B30] font-medium mb-3 md:mb-4">
              PLATFORM CAPABILITIES
            </p>

            <h2
              className="
              font-extrabold tracking-[-0.5px] [font-family:var(--font-sora)]
              max-w-[780px] mx-auto

              text-[26px] leading-[34px]
              sm:text-[32px] sm:leading-[40px]
              md:text-[38px] md:leading-[46px]
              lg:text-[42px] lg:leading-[52px]
            "
            >
              Everything Your Compliance Team Needs. Built In.
            </h2>

          </div>

          {/* ===== GRID ===== */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 lg:gap-8">

            {capabilities.map((item, i) => (
              <div
                key={i}
                className="
                  bg-[var(--bg-dark-2)]
                  rounded-[14px] md:rounded-[16px]
                  p-6 sm:p-7 md:p-8
                  min-h-[220px] md:min-h-[240px]

                  hover:bg-[#102343]
                  transition duration-300
                  flex flex-col
                "
              >

                {/* ICON */}
                <div className="mb-6 md:mb-8">
                  <Image
                    src={item.icon}
                    alt={item.title}
                    width={22}
                    height={22}
                    className="md:w-[26px] md:h-[26px]"
                  />
                </div>

                {/* TITLE */}
                <h3
                  className="
                  [font-family:var(--font-sora)] font-semibold mb-3 md:mb-4

                  text-[16px] leading-[24px]
                  sm:text-[17px]
                  md:text-[18px] md:leading-[26px]
                "
                >
                  {item.title}
                </h3>

                {/* DESC */}
                <p
                  className="
                  text-[#A8B3CF]

                  text-[13px] leading-[20px]
                  sm:text-[14px] sm:leading-[22px]
                "
                >
                  {item.desc}
                </p>

              </div>
            ))}

          </div>

        </div>
      </Container>
    </section>
  )
}