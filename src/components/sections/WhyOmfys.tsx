import Container from "../ui/Container"
import { Check } from "lucide-react"

export default function WhyOmfys() {
  return (
    <section className="bg-white py-[110px]">

      <Container>
        <div className="grid md:grid-cols-2 gap-[80px] items-center">

          {/* ===== LEFT CONTENT ===== */}
          <div>

            {/* Label */}
            <p className="text-[12px] tracking-[3px] text-[#FF3B30] font-medium mb-4">
              WHY OMFYS
            </p>

            {/* Heading */}
            <h2 className="text-[44px] leading-[52px] font-extrabold tracking-[-0.5px] text-black [font-family:var(--font-sora)] mb-10">
              Real-Time Compliance Visibility
            </h2>

            {/* Points */}
            <div className="space-y-8">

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
                <div key={i} className="flex items-start gap-4">

                  {/* ICON */}
                  <div className="w-7 h-7 flex items-center justify-center rounded-full bg-[#FF3B30] shrink-0">
                    <Check size={16} strokeWidth={3} className="text-white" />
                  </div>

                  {/* TEXT */}
                  <div>
                    <h4 className="text-[16px] [font-family:var(--font-sora)] font-semibold text-black mb-1">
                      {item.title}
                    </h4>
                    <p className="text-[14px] text-[#6B7280] leading-[22px] max-w-[420px]">
                      {item.desc}
                    </p>
                  </div>

                </div>
              ))}

            </div>

          </div>

          {/* ===== RIGHT DASHBOARD MOCK ===== */}
          <div className="relative flex justify-center">

            {/* IMAGE */}
            <img
              src="/ui-screen.png"
              alt="Dashboard UI"
              className="
                w-full max-w-[600px]
                rounded-[20px]
              "
            />

          </div>

        </div>
      </Container>

    </section>
  )
}