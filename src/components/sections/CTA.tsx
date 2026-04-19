import Container from "../ui/Container"

export default function CTA() {
  return (
    <section className="bg-[#F2F3FF] py-[100px]">

      <Container>
        <div className="bg-[#1E2F5B] rounded-[32px] px-[60px] py-[70px] text-center max-w-[1100px] mx-auto">

          {/* HEADING */}
          <h2 className="text-[40px] leading-[48px] font-extrabold text-white [font-family:var(--font-sora)]">
            Ready to Transform Your <br /> Compliance?
          </h2>

          {/* SUBTEXT */}
          <p className="mt-6 text-[16px] leading-[26px] text-white/70 max-w-[640px] mx-auto">
            The smartest compliance teams in the UK are replacing spreadsheets
            and guesswork with purpose built AI platforms. Start today
          </p>

          {/* BUTTONS */}
          <div className="mt-10 flex justify-center gap-6">

            {/* PRIMARY */}
            <button className="bg-[#FF3B30] [font-family:var(--font-sora)] text-white px-8 py-[14px] rounded-full text-[16px] font-medium shadow-md hover:opacity-90 transition">
              Book a Demo
            </button>

            {/* SECONDARY */}
            <button className="border border-white/20 [font-family:var(--font-sora)] text-white px-8 py-[14px] rounded-full text-[16px] font-medium hover:bg-white/10 transition">
              Schedule Call
            </button>

          </div>

        </div>
      </Container>

    </section>
  )
}