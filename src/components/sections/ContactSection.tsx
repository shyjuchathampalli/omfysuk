import Container from "../ui/Container"
import ContactForm from "./ContactForm"

export default function ContactSection() {
  return (
    <section id="contact" className="bg-white pt-[100px] pb-[80px] border-b-[4px] border-[#FF3B30]">

      <Container>
        <div className="grid md:grid-cols-2 gap-16 items-start">

          {/* ===== LEFT ===== */}
          <div>

            {/* HEADING */}
            <h2 className="text-[36px] leading-[44px] font-extrabold text-[#1F2A44] [font-family:var(--font-sora)]">
              Talk to Our Team
            </h2>

            {/* SUBTEXT */}
            <p className="mt-4 text-[16px] leading-[26px] text-[#6B7280] max-w-[500px]">
              Whether you're an enterprise looking to automate or an investor
              seeking high-growth SaaS, we're ready for the conversation.
            </p>

            {/* FORM */}
            <div className="mt-8">
              <ContactForm />
            </div>

          </div>

          {/* ===== RIGHT ===== */}
          <div className="relative flex flex-col items-center pt-20">

            {/* IMAGE */}
            <img
              src="/address_info.png"
              alt="address"
              className="w-full max-w-[420px] relative z-10"
            />

            {/* CARD */}
            <div className="-mt-[16px] bg-[#F2F3FF] rounded-[16px] p-6 shadow-sm max-w-[430px] w-full relative z-20">

              <h4 className="text-[18px] [font-family:var(--font-sora)] font-semibold text-[#1F2A44]">
                Headquarters
              </h4>

              {/* ADDRESS */}
              <div className="mt-4 flex gap-3 text-[14px] text-[#6B7280] leading-[22px]">

                {/* ICON */}
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="mt-[2px]"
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
              <div className="mt-4 flex gap-3 text-[14px] text-[#1F2A44] font-medium">

                {/* ICON */}
                <svg
                  width="26"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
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