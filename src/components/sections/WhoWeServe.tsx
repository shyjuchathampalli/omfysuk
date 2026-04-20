import Container from "../ui/Container"

export default function WhoWeServe() {
  const sectors = [
    "Care Homes",
    "Healthcare",
    "Housing",
    "Enterprise",
    "Education",
    "Technology Scale-Ups",
    "Finance",
    "HR Teams",
  ]

  return (
    <section className="bg-white py-[70px] md:py-[90px] lg:py-[100px]">

      <Container>
        <div className="text-center max-w-[900px] mx-auto">

          {/* TOP LABEL */}
          <p className="
            text-[11px] sm:text-[12px]
            tracking-[2px] md:tracking-[4px]
            text-[#FF3B30] font-medium uppercase
          ">
            WHO WE SERVE
          </p>

          {/* HEADING */}
          <h2 className="
            mt-3 md:mt-4
            font-extrabold text-black [font-family:var(--font-sora)]

            text-[26px] leading-[34px]
            sm:text-[32px] sm:leading-[40px]
            md:text-[36px] md:leading-[44px]
            lg:text-[40px] lg:leading-[48px]
          ">
            Designed For Regulated Sectors
          </h2>

          {/* SUBTEXT */}
          <p className="
            mt-3 md:mt-4
            text-[#6B7280]

            text-[14px] leading-[22px]
            sm:text-[15px] sm:leading-[24px]
            md:text-[16px] md:leading-[26px]

            max-w-[640px] mx-auto
          ">
            Our platforms serve any UK organisation navigating complex
            compliance obligations from SMEs to enterprise.
          </p>

        </div>

        {/* ===== CHIPS ===== */}
        <div className="
          mt-10 md:mt-12
          flex flex-wrap justify-center
          gap-3 sm:gap-4
          max-w-[900px] mx-auto
        ">

          {sectors.map((item, index) => (
            <div
              key={index}
              className="
                flex items-center gap-2 sm:gap-3

                px-4 sm:px-5
                py-2.5 sm:py-3

                rounded-full border border-[#E5E7EB]
                bg-white

                text-[13px] sm:text-[14px] md:text-[15px]
                text-[#374151] font-medium

                shadow-sm hover:shadow-md
                transition duration-200
                whitespace-nowrap
              "
            >
              {/* RED DOT */}
              <span className="w-2 h-2 rounded-full bg-[#FF3B30] shrink-0" />

              {item}
            </div>
          ))}

        </div>
      </Container>

    </section>
  )
}