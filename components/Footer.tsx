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
              <svg width="48" height="40" viewBox="0 0 40 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white">
                <path d="M20 0L24 8H16L20 0Z" fill="currentColor"/>
                <path d="M12 4L16 12H8L12 4Z" fill="currentColor"/>
                <path d="M28 4L32 12H24L28 4Z" fill="currentColor"/>
                <text x="50%" y="28" textAnchor="middle" fill="currentColor" className="font-serif text-[22px] tracking-[0.1em] uppercase">MBS</text>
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
