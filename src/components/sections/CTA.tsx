import Container from "../ui/Container"

export default function CTA() {
  return (
    <section className="bg-[#F2F3FF] py-[70px] md:py-[90px] lg:py-[100px]">

      <Container>
        <div className="
          bg-[#1E2F5B] rounded-[24px] md:rounded-[28px] lg:rounded-[32px]

          px-6 sm:px-10 md:px-14 lg:px-[60px]
          py-10 sm:py-12 md:py-16 lg:py-[70px]

          text-center
          max-w-[1100px] mx-auto
        ">

          {/* HEADING */}
          <h2 className="
            text-white [font-family:var(--font-sora)] font-extrabold

            text-[26px] leading-[34px]
            sm:text-[32px] sm:leading-[40px]
            md:text-[36px] md:leading-[44px]
            lg:text-[40px] lg:leading-[48px]
          ">
            Ready to Transform Your Compliance?
          </h2>

          {/* SUBTEXT */}
          <p className="
            mt-4 md:mt-6
            text-white/70

            text-[14px] leading-[22px]
            sm:text-[15px] sm:leading-[24px]
            md:text-[16px] md:leading-[26px]

            max-w-[640px] mx-auto
          ">
            The smartest compliance teams in the UK are replacing spreadsheets
            and guesswork with purpose-built AI platforms. Start today.
          </p>

          {/* BUTTONS */}
          <div className="
            mt-8 md:mt-10
            flex flex-col sm:flex-row
            justify-center
            gap-4 sm:gap-6
          ">

            {/* PRIMARY */}
            <a 
            href="#contact"
            className="
              bg-[#FF3B30] [font-family:var(--font-sora)] text-white

              px-6 sm:px-8
              py-3 sm:py-[14px]

              rounded-full

              text-[14px] sm:text-[15px] md:text-[16px]
              font-medium

              shadow-md hover:opacity-90 transition
            ">
              Book a Demo
            </a>

            {/* SECONDARY */}
            <a
              href="#contact"
              className="
              border border-white/20 [font-family:var(--font-sora)] text-white

              px-6 sm:px-8
              py-3 sm:py-[14px]

              rounded-full

              text-[14px] sm:text-[15px] md:text-[16px]
              font-medium

              hover:bg-white/10 transition
            ">
              Schedule Call
            </a>

          </div>

        </div>
      </Container>

    </section>
  )
}