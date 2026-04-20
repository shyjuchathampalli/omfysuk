import Container from "../ui/Container"

export default function Stats() {
  return (
    <section className="bg-[#fff] border-b border-[#E0E6ED] py-[50px] md:py-[70px] lg:py-[80px]">

      <Container>
        <div className="max-w-[1100px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-y-8 md:gap-y-10 text-center">

          {/* 1 */}
          <div>
            <h3 className="
              font-extrabold [font-family:var(--font-sora)]
              tracking-[-0.5px]

              text-[28px] leading-[32px]
              sm:text-[32px] sm:leading-[36px]
              md:text-[36px] md:leading-[40px]
              lg:text-[40px] lg:leading-[44px]

              text-[#0E1A3A]
            ">
              750+
            </h3>

            <p className="
              mt-2
              text-[13px]
              sm:text-[14px]
              text-[#6B7A99]
            ">
              Sponsor Licence Holders
            </p>
          </div>

          {/* 2 */}
          <div>
            <h3 className="
              font-extrabold [font-family:var(--font-sora)]
              tracking-[-0.5px]

              text-[28px] leading-[32px]
              sm:text-[32px] sm:leading-[36px]
              md:text-[36px] md:leading-[40px]
              lg:text-[40px] lg:leading-[44px]

              text-[#A50F1A]
            ">
              128%
            </h3>

            <p className="
              mt-2
              text-[13px]
              sm:text-[14px]
              text-[#6B7A99]
            ">
              YoY Visa Growth
            </p>
          </div>

          {/* 3 */}
          <div>
            <h3 className="
              font-extrabold [font-family:var(--font-sora)]
              tracking-[-0.5px]

              text-[28px] leading-[32px]
              sm:text-[32px] sm:leading-[36px]
              md:text-[36px] md:leading-[40px]
              lg:text-[40px] lg:leading-[44px]

              text-[#0E1A3A]
            ">
              £30K+
            </h3>

            <p className="
              mt-2
              text-[13px]
              sm:text-[14px]
              text-[#6B7A99]
            ">
              Penalty Risk
            </p>
          </div>

          {/* 4 */}
          <div>
            <h3 className="
              font-extrabold [font-family:var(--font-sora)]
              tracking-[-0.5px]

              text-[28px] leading-[32px]
              sm:text-[32px] sm:leading-[36px]
              md:text-[36px] md:leading-[40px]
              lg:text-[40px] lg:leading-[44px]

              text-[#A50F1A]
            ">
              3,000+
            </h3>

            <p className="
              mt-2
              text-[13px]
              sm:text-[14px]
              text-[#6B7A99]
            ">
              Rules Automated
            </p>
          </div>

        </div>
      </Container>

    </section>
  )
}