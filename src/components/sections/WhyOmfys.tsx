import Container from "../ui/Container"
import { Check } from "lucide-react"

export default function WhyOmfys() {
  return (
    <section className="bg-white py-[70px] md:py-[90px] lg:py-[110px]">

      <Container>
        <div className="grid lg:grid-cols-2 gap-10 md:gap-14 lg:gap-[80px] items-center">

          {/* ===== LEFT CONTENT ===== */}
          <div>

            {/* Label */}
            <p className="text-[11px] sm:text-[12px] tracking-[2px] md:tracking-[3px] text-[#FF3B30] font-medium mb-3 md:mb-4">
              WHY OMFYS
            </p>

            {/* Heading */}
            <h2
              className="
              font-extrabold tracking-[-0.5px] text-black [font-family:var(--font-sora)]

              text-[26px] leading-[34px]
              sm:text-[32px] sm:leading-[40px]
              md:text-[38px] md:leading-[46px]
              lg:text-[44px] lg:leading-[52px]

              mb-8 md:mb-10
            "
            >
              Real-Time Compliance Visibility
            </h2>

            {/* Points */}
            <div className="space-y-6 md:space-y-8">

              {[
                {
                  title: "UK Compliance Only",
                  desc: "Not a generic tool. Built exclusively for UK regulated sectors and UKVI requirements.",
                },
                {
                  title: "AI That Acts, Not Alerts",
                  desc: "Our platform takes automated compliance actions not just notifications you still have to action manually.",
                },
                {
                  title: "Evidence-Ready by Default",
                  desc: "Every action is audit-logged automatically. No manual documentation for UKVI audits.",
                },
                {
                  title: "No Consultants Required",
                  desc: "Self-serve onboarding. Your team is up and running in under 72 hours no implementation project needed.",
                },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 md:gap-4">

                  {/* ICON */}
                  <div className="
                    w-6 h-6 md:w-7 md:h-7
                    flex items-center justify-center
                    rounded-full bg-[#FF3B30] shrink-0
                  ">
                    <Check size={14} className="text-white md:w-4 md:h-4" strokeWidth={3} />
                  </div>

                  {/* TEXT */}
                  <div>
                    <h4
                      className="
                      [font-family:var(--font-sora)] font-semibold text-black

                      text-[15px]
                      sm:text-[16px]

                      mb-1
                    "
                    >
                      {item.title}
                    </h4>

                    <p
                      className="
                      text-[#6B7280]

                      text-[13px] leading-[20px]
                      sm:text-[14px] sm:leading-[22px]

                      max-w-[420px]
                    "
                    >
                      {item.desc}
                    </p>
                  </div>

                </div>
              ))}

            </div>

          </div>

          {/* ===== RIGHT IMAGE ===== */}
          <div className="relative flex justify-center">

            <img
              src="/ui-screen.png"
              alt="Dashboard UI"
              className="
                w-full
                max-w-[520px] md:max-w-[580px] lg:max-w-[600px]

                rounded-[16px] md:rounded-[20px]

                shadow-[0_20px_60px_rgba(0,0,0,0.08)]
              "
            />

          </div>

        </div>
      </Container>

    </section>
  )
}