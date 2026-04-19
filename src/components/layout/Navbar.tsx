import Container from "../ui/Container"
import Image from "next/image"
import Link from "next/link"

const navItems = [
  { name: "Home", href: "/", active: true },
  { name: "Products", href: "#products", active: false },
  { name: "Solutions", href: "#solutions", active: false },
  { name: "About", href: "#about", active: false },
  { name: "Contact", href: "#contact", active: false },
]

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full bg-[#14265B]">
      <Container>

        <div className="flex items-center justify-between h-[68px]">

          {/* LOGO */}
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="OMFYS Logo"
              width={32}
              height={32}
              className="object-contain"
            />
            <span className="font-heading text-[18px] font-semibold text-white tracking-wide">
              OMFYS
            </span>
          </Link>

          {/* 🔵 NAV ITEMS */}
          <nav className="hidden md:flex items-center gap-10 text-[14px] font-medium">

            {navItems.map((item, i) => (
              <Link
                key={i}
                href={item.href}
                className={`
                  relative pb-2 transition-all duration-300 [font-family:var(--font-sora)]
                  ${item.active ? "text-[var(--primary)]" : "text-white hover:text-[var(--primary)]"}
                `}
              >
                {item.name}

                {/* Active / Hover underline */}
                <span
                  className={`
                    absolute left-0 bottom-0 h-[2px] rounded-full bg-[var(--primary)] transition-all duration-300
                    ${item.active ? "w-full" : "w-0 group-hover:w-full"}
                  `}
                />
              </Link>
            ))}

          </nav>

          {/* 🔴 CTA BUTTON */}
          <div>
            <button className="bg-[var(--primary)] [font-family:var(--font-sora)] text-white px-6 py-[10px] rounded-full text-[14px] font-medium hover:opacity-90 transition">
              Get in Touch
            </button>
          </div>

        </div>

      </Container>
    </header>
  )
}