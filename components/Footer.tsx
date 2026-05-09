import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#0a0a0a] border-t border-white/5 pt-20 pb-8 px-6">
      <div className="max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {/* Column 1 */}
          <div className="flex flex-col items-start">
            <Link href="#home" className="mb-6 block">
              <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white">
                <path d="M32 8 L35 20 L32 32 L29 20 Z" fill="white" />
                <path d="M30 18 C 20 16 10 20 6 24 C 14 22 24 20 30 21 Z" fill="#e5e5e5" />
                <path d="M34 18 C 44 16 54 20 58 24 C 50 22 40 20 34 21 Z" fill="#e5e5e5" />
                <path d="M30 22 C 22 20 14 24 10 27 C 18 25 26 23 30 24 Z" fill="#a3a3a3" />
                <path d="M34 22 C 42 20 50 24 54 27 C 46 25 38 23 34 24 Z" fill="#a3a3a3" />
                <path d="M30 26 C 24 24 18 28 14 30 C 20 28 26 26 30 27 Z" fill="#525252" />
                <path d="M34 26 C 40 24 46 28 50 30 C 44 28 38 26 34 27 Z" fill="#525252" />
                <text x="50%" y="58" textAnchor="middle" fill="currentColor" className="font-serif text-[28px] tracking-[0.05em]">MBS</text>
              </svg>
            </Link>
            <p className="text-[14px] text-white/70 max-w-[250px]">
              Bespoke automotive interiors. Dubai.
            </p>
          </div>

          {/* Column 2 */}
          <div className="flex flex-col">
            <h4 className="text-[12px] uppercase tracking-[0.2em] text-white/40 mb-6">Studio</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-[14px] h-[14px] text-[#c9a96e] mt-1 shrink-0" />
                <span className="text-[14px] text-white/70">
                  Al Quoz Industrial Area 3<br />
                  Dubai, United Arab Emirates
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-[14px] h-[14px] text-[#c9a96e] shrink-0" />
                <span className="text-[14px] text-white/70">+971 4 320 5762</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-[14px] h-[14px] text-[#c9a96e] shrink-0" />
                <a href="mailto:studio@mbs-dubai.com" className="text-[14px] text-white/70 hover:text-white transition-colors">
                  studio@mbs-dubai.com
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3 */}
          <div className="flex flex-col">
            <h4 className="text-[12px] uppercase tracking-[0.2em] text-white/40 mb-6">Navigate</h4>
            <ul className="space-y-3 flex flex-col items-start">
              {["Home", "Collections", "Craftsmanship", "Our Story", "Contact"].map((item) => (
                <li key={item}>
                  <Link
                    href={`#${item.toLowerCase().replace(" ", "-")}`}
                    className="text-[14px] text-white/70 hover:text-white transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex justify-center">
          <p className="text-[12px] text-white/40">
            © {new Date().getFullYear()} MBS. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
