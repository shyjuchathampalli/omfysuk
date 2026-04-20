import Container from "../ui/Container"
import ContactForm from "./ContactForm"

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="bg-white pt-[70px] md:pt-[90px] lg:pt-[100px] pb-[60px] md:pb-[70px] lg:pb-[80px] border-b-[4px] border-[#FF3B30]"
    >
      <Container>
        <div className="grid lg:grid-cols-2 gap-12 md:gap-14 lg:gap-16 items-start">

          {/* ===== LEFT ===== */}
          <div>

            {/* HEADING */}
            <h2 className="
              text-[#1F2A44] [font-family:var(--font-sora)] font-extrabold

              text-[26px] leading-[34px]
              sm:text-[30px] sm:leading-[38px]
              md:text-[34px] md:leading-[42px]
              lg:text-[36px] lg:leading-[44px]
            ">
              Talk to Our Team
            </h2>

            {/* SUBTEXT */}
            <p className="
              mt-3 md:mt-4
              text-[#6B7280]

              text-[14px] leading-[22px]
              sm:text-[15px] sm:leading-[24px]
              md:text-[16px] md:leading-[26px]

              max-w-[500px]
            ">
              Whether you're an enterprise looking to automate or an investor
              seeking high-growth SaaS, we're ready for the conversation.
            </p>

            {/* FORM */}
            <div className="mt-6 md:mt-8">
              <ContactForm />
            </div>

          </div>

          {/* ===== RIGHT ===== */}
          <div className="relative flex flex-col items-center lg:items-end">

            {/* IMAGE */}
            <img
              src="/address_info.png"
              alt="address"
              className="
                w-full
                max-w-[280px] sm:max-w-[340px] md:max-w-[380px] lg:max-w-[420px]
                relative z-10
              "
            />

            {/* CARD */}
            <div className="
              -mt-6 md:-mt-8
              bg-[#F2F3FF]
              rounded-[14px] md:rounded-[16px]

              p-5 md:p-6
              shadow-sm

              max-w-[420px] w-full
              relative z-20
            ">

              <h4 className="
                text-[#1F2A44] [font-family:var(--font-sora)] font-semibold

                text-[16px] md:text-[18px]
              ">
                Headquarters
              </h4>

              {/* ADDRESS */}
              <div className="
                mt-3 md:mt-4
                flex gap-3
                text-[#6B7280]

                text-[13px] leading-[20px]
                md:text-[14px] md:leading-[22px]
              ">

                {/* ICON */}
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="mt-[2px] shrink-0"
                >
                  <path
                    d="M12 21s-6-5.33-6-10a6 6 0 1112 0c0 4.67-6 10-6 10z"
                    stroke="#CB2B2D"
                    strokeWidth="2"
                  />
                  <circle cx="12" cy="11" r="2.5" fill="#CB2B2D" />
                </svg>

                <p>
                  Weatherill House, New South Quarter, <br />
                  23, Whitestone Way, Croydon, <br />
                  England, CR0 4WF
                </p>
              </div>

              {/* EMAIL */}
              <div className="
                mt-3 md:mt-4
                flex gap-3
                text-[#1F2A44] font-medium

                text-[13px] md:text-[14px]
              ">

                {/* ICON */}
                <svg
                  width="24"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="shrink-0"
                >
                  <rect
                    x="3"
                    y="5"
                    width="18"
                    height="14"
                    rx="2"
                    stroke="#CB2B2D"
                    strokeWidth="2"
                  />
                  <path
                    d="M3 7l9 6 9-6"
                    stroke="#CB2B2D"
                    strokeWidth="2"
                  />
                </svg>

                <p>hello@omfys.co.uk</p>
              </div>

            </div>

          </div>

        </div>
      </Container>
    </section>
  )
}