import Container from "../ui/Container"

export default function Stats() {
  return (
    //add border bottom
    <section className="bg-[#fff] border-b border-[#E0E6ED] py-[80px]">

      <Container>
        <div className="max-w-[1100px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-y-10 md:gap-0 text-center">

          {/* 1 */}
          <div>
            <h3 className="text-[40px] font-extrabold tracking-[-0.5px] text-[#0E1A3A] [font-family:var(--font-sora)]">
              750+
            </h3>
            <p className="mt-2 text-[14px] text-[#6B7A99]">
              Sponsor Licence Holders
            </p>
          </div>

          {/* 2 */}
          <div>
            <h3 className="text-[40px] font-extrabold tracking-[-0.5px] text-[#A50F1A] [font-family:var(--font-sora)]">
              128%
            </h3>
            <p className="mt-2 text-[14px] text-[#6B7A99]">
              YoY Visa Growth
            </p>
          </div>

          {/* 3 */}
          <div>
            <h3 className="text-[40px] font-extrabold tracking-[-0.5px] text-[#0E1A3A] [font-family:var(--font-sora)]">
              £30K+
            </h3>
            <p className="mt-2 text-[14px] text-[#6B7A99]">
              Penalty Risk
            </p>
          </div>

          {/* 4 */}
          <div>
            <h3 className="text-[40px] font-extrabold tracking-[-0.5px] text-[#A50F1A] [font-family:var(--font-sora)]">
              3,000+
            </h3>
            <p className="mt-2 text-[14px] text-[#6B7A99]">
              Rules Automated
            </p>
          </div>

        </div>
      </Container>

    </section>
  )
}