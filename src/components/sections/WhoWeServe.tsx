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
    <section className="bg-white py-[100px]">

      <Container>
        <div className="text-center max-w-[900px] mx-auto">

          {/* TOP LABEL */}
          <p className="text-[12px] tracking-[4px] text-[#FF3B30] font-medium uppercase">
            WHO WE SERVE
          </p>

          {/* HEADING */}
          <h2 className="mt-4 text-[40px] leading-[48px] font-extrabold text-black [font-family:var(--font-sora)]">
            Designed For Regulated Sectors
          </h2>

          {/* SUBTEXT */}
          <p className="mt-4 text-[16px] leading-[26px] text-[#6B7280] max-w-[640px] mx-auto">
            Our platforms serve any UK organisation navigating complex
            compliance obligations from SMEs to enterprise.
          </p>

        </div>

        {/* ===== CHIPS ===== */}
        <div className="mt-12 flex flex-wrap justify-center gap-4 max-w-[900px] mx-auto">

          {sectors.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-3 px-5 py-3 rounded-full border border-[#E5E7EB] bg-white text-[15px] text-[#374151] font-medium shadow-sm hover:shadow-md transition"
            >
              {/* RED DOT */}
              <span className="w-2 h-2 rounded-full bg-[#FF3B30]" />

              {item}
            </div>
          ))}

        </div>
      </Container>

    </section>
  )
}