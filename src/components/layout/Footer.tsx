import { motion } from "framer-motion"
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin, Twitter } from "lucide-react"
import { Separator } from "@/components/ui/separator"

const companyInfo = {
  name: "Skyline Constructors Inc.",
  tagline: "Building the Future, Restoring the Past",
  address: "6801 Urban Avenue, Suite 405, New City, ST 84957",
  phone: "+1 (555) 341-9801",
  email: "info@skylineconstruct.com",
}

const socialLinks = [
  {
    label: "Facebook",
    href: "https://facebook.com/skylineconstruct",
    icon: Facebook
  },
  {
    label: "Instagram",
    href: "https://instagram.com/skylineconstruct",
    icon: Instagram
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/company/skylineconstruct",
    icon: Linkedin
  },
  {
    label: "Twitter",
    href: "https://twitter.com/skylineconstruct",
    icon: Twitter
  },
]

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact", href: "/contact" }
]

const footerMotion = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { delay: 0.1, duration: 0.6, ease: [0.43, 0.13, 0.23, 0.96] } }
}

function cn(...classes: (string | undefined | false)[]) {
  return classes.filter(Boolean).join(" ")
}

const Footer = () => (
  <motion.footer
    initial="initial"
    whileInView="animate"
    variants={footerMotion}
    className={cn(
      "w-full relative z-10",
      "pt-12 md:pt-16 pb-6 md:pb-7",
      "bg-gradient-to-br from-blue-800 via-blue-950 to-slate-900",
      "dark:bg-gradient-to-br dark:from-slate-900 dark:via-blue-950 dark:to-blue-900",
      "text-white"
    )}
    aria-label="Footer"
  >
    <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-12">
      <div className="flex flex-col md:flex-row justify-between gap-12 md:gap-6">
        {/* Company Brand & Info */}
        <div className="flex-[2] min-w-[220px]">
          <motion.div
            whileHover={{ scale: 1.04 }}
            transition={{ type: "spring", stiffness: 160, damping: 7 }}
            className={cn(
              "inline-flex items-center space-x-2 mb-3"
            )}
          >
            <span
              className={cn(
                "inline-block rounded-full bg-gradient-to-tr from-blue-400 via-blue-600 to-blue-900",
                "shadow-lg shadow-blue-800/20",
                "p-2"
              )}
              aria-hidden
            />
            <span className="text-2xl font-black tracking-tight select-none">
              Skyline<span className="font-extrabold text-blue-400 dark:text-blue-300">C</span>onstructors
            </span>
          </motion.div>
          <p className="text-base text-slate-50/85 font-medium max-w-xs mb-4">{companyInfo.tagline}</p>
          <div className="flex flex-col gap-2 text-sm text-slate-200/90">
            <span className="flex items-start gap-2">
              <MapPin className="w-5 h-5 text-blue-400 shrink-0" aria-hidden />
              <span>{companyInfo.address}</span>
            </span>
            <span className="flex items-center gap-2">
              <Phone className="w-5 h-5 text-blue-400 shrink-0" aria-hidden />
              <a href={`tel:${companyInfo.phone.replace(/\D+/g, "")}`} className="hover:underline hover:text-blue-400 transition-colors">
                {companyInfo.phone}
              </a>
            </span>
            <span className="flex items-center gap-2">
              <Mail className="w-5 h-5 text-blue-400 shrink-0" aria-hidden />
              <a href={`mailto:${companyInfo.email}`} className="hover:underline hover:text-blue-400 transition-colors">
                {companyInfo.email}
              </a>
            </span>
          </div>
        </div>
        {/* Quick Links */}
        <div className="flex flex-1 flex-col min-w-[140px] mb-6 md:mb-0">
          <h3 className="font-bold text-base text-blue-300 mb-3 tracking-wider">Quick Links</h3>
          <nav aria-label="Footer Sitelinks">
            <ul className="space-y-1.5">
              {navLinks.map(link => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className={cn(
                      "text-white/80 transition-colors",
                      "hover:text-blue-400 hover:pl-2 duration-150",
                      "focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-500 rounded"
                    )}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        {/* Social Media */}
        <div className="flex flex-1 flex-col min-w-[170px]">
          <h3 className="font-bold text-base text-blue-300 mb-3 tracking-wider">Connect With Us</h3>
          <div className="flex flex-wrap gap-3">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                aria-label={label}
                rel="noopener noreferrer"
                target="_blank"
                key={label}
                href={href}
                className={cn(
                  "group flex items-center gap-2 rounded-full px-0 py-1.5 hover:bg-blue-800/80 hover:text-blue-200 transition-colors focus-visible:ring-2 focus-visible:ring-blue-500 focus:outline-none"
                )}
                tabIndex={0}
              >
                <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-white/10 group-hover:bg-white/20">
                  <Icon className="w-5 h-5 text-blue-300 group-hover:text-blue-400 transition-transform group-hover:scale-110" />
                </span>
                <span className="font-medium hidden sm:inline text-white tracking-wide group-hover:text-blue-200 transition">
                  {label}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
      <Separator className="bg-blue-400/10 border-none h-[1.5px]" />
      {/* Copyright */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pt-3 text-xs text-slate-300/80 gap-1">
        <span>&copy; {new Date().getFullYear()} Skyline Constructors Inc. All rights reserved.</span>
        <div className="flex-1 min-w-[100px] flex md:justify-end gap-6">
          <a
            href="/privacy"
            className="hover:text-blue-300 transition-colors focus-visible:ring-2 focus-visible:ring-blue-500 focus:outline-none"
          >
            Privacy Policy
          </a>
          <a
            href="/terms"
            className="hover:text-blue-300 transition-colors focus-visible:ring-2 focus-visible:ring-blue-500 focus:outline-none"
          >
            Terms of Service
          </a>
          <a
            href="https://goo.gl/maps/XaDfS8JVKjvTT5GF8"
            rel="noopener noreferrer"
            target="_blank"
            className="hover:text-blue-300 transition-colors focus-visible:ring-2 focus-visible:ring-blue-500 focus:outline-none"
          >
            View Map
          </a>
        </div>
      </div>
    </div>
  </motion.footer>
)

export default Footer