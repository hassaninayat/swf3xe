import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Menu, X, Phone, Mail } from "lucide-react"

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQs", href: "#faqs" }
]

const LOGO_URL =
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=96&q=80"

const LOGO_ALT = "SkyBuild Construction"

const CONTACT_PHONE = "+1 (888) 123-4567"
const CONTACT_EMAIL = "info@skybuild.com"

const Header: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header
      className="sticky top-0 z-50 w-full backdrop-blur-xl bg-white/70 dark:bg-neutral-950/70 shadow-xl border-b border-b-white/30 dark:border-b-neutral-800 supports-[backdrop-filter]:bg-white/60 transition-[background] duration-300"
      aria-label="Site navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10">
        <div className="flex h-20 items-center justify-between">

          {/* Logo & Branding */}
          <a
            href="/"
            aria-label="Go to homepage"
            className="flex items-center gap-3 select-none group"
          >
            <motion.img
              src={LOGO_URL}
              alt={LOGO_ALT}
              width={48}
              height={48}
              className="rounded-full ring-[3px] ring-blue-500/60 dark:ring-blue-400/70 shadow-xl group-hover:scale-110 transition-transform duration-300"
              initial={{ scale: 1 }}
              whileHover={{ scale: 1.08, rotate: -3 }}
              whileTap={{ scale: 0.95 }}
            />
            <motion.span
              className="text-2xl font-bold text-neutral-900 dark:text-white tracking-widest leading-none relative"
              initial={{ x: 0 }}
              whileHover={{ x: 4, color: "#2563eb" }}
              aria-label="SkyBuild Construction"
            >
              SkyBuild
              <span className="block text-xs text-blue-600 dark:text-blue-400 font-semibold tracking-wide -mt-1 ml-1">
                Construction
              </span>
            </motion.span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-3 xl:gap-6" aria-label="Primary">
            {NAV_ITEMS.map((item) => (
              <motion.a
                href={item.href}
                key={item.label}
                className="relative px-3 py-2 rounded-[24px] font-medium text-sm text-neutral-800 dark:text-neutral-100 hover:text-blue-700 dark:hover:text-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-400/60 transition-all duration-200"
                initial={false}
                whileHover={{
                  scale: 1.08,
                  backgroundColor: "rgba(29,78,216,0.04)",
                  color: "#2563eb"
                }}
                whileTap={{ scale: 0.97 }}
              >
                <span className="relative z-20">{item.label}</span>
                <motion.span
                  className="absolute left-1 right-1 bottom-1 h-1 rounded-lg bg-blue-400 opacity-0 group-hover:opacity-70"
                  layoutId="nav-underline"
                />
              </motion.a>
            ))}
            <Button
              className="ml-5 px-6 py-2 text-base font-semibold bg-gradient-to-br from-blue-600 to-secondary-400 hover:from-blue-700 hover:to-blue-500 text-white shadow-lg shadow-blue-700/10 rounded-2xl transition-all duration-300"
              asChild
            >
              <a href="#contact">Contact Us</a>
            </Button>
          </nav>

          {/* Desktop Contact Info */}
          <div className="hidden xl:flex items-center gap-4 ml-6">
            <span className="flex items-center gap-1 text-neutral-600 dark:text-neutral-300 font-medium text-sm">
              <Phone className="w-4 h-4 mr-1 text-blue-500 dark:text-blue-400" aria-hidden />
              <a href={`tel:${CONTACT_PHONE.replace(/\s|\(|\)/g, "")}`} className="hover:underline">{CONTACT_PHONE}</a>
            </span>
            <span className="flex items-center gap-1 text-neutral-600 dark:text-neutral-300 font-medium text-sm">
              <Mail className="w-4 h-4 mr-1 text-blue-500 dark:text-blue-400" aria-hidden />
              <a href={`mailto:${CONTACT_EMAIL}`} className="hover:underline">{CONTACT_EMAIL}</a>
            </span>
          </div>

          {/* Mobile Nav Toggle */}
          <motion.button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="lg:hidden rounded-full p-2 bg-neutral-200/60 dark:bg-neutral-800/90 text-neutral-700 dark:text-neutral-200 hover:bg-blue-300/20 dark:hover:bg-blue-900/80 shadow-lg active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 transition-all"
            whileTap={{ scale: 0.85 }}
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? <X className="w-6 h-6" aria-hidden /> : <Menu className="w-6 h-6" aria-hidden />}
          </motion.button>
        </div>
      </div>

      {/* --- Mobile Navigation Drawer --- */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            key="mobile-nav"
            className="fixed inset-0 z-[99] bg-gradient-to-br from-blue-600/95 via-blue-800/70 to-secondary-950/98 backdrop-blur-xl dark:bg-neutral-950/95"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.30 }}
          >
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between h-20 px-6">
                <a href="/" className="flex items-center gap-2 select-none">
                  <img
                    src={LOGO_URL}
                    alt={LOGO_ALT}
                    width={40}
                    height={40}
                    className="rounded-full ring-2 ring-blue-200 shadow-md"
                  />
                  <span className="text-lg font-extrabold tracking-wide text-white">
                    SkyBuild
                  </span>
                </a>
                <button
                  type="button"
                  aria-label="Close menu"
                  className="rounded-full p-2 bg-neutral-800/80 text-white hover:bg-blue-600/80 transition"
                  onClick={() => setMobileOpen(false)}
                >
                  <X className="w-7 h-7" />
                </button>
              </div>
              <motion.ul
                className="flex flex-col gap-2 items-center mt-8 mb-8"
                initial="closed"
                animate="open"
                variants={{
                  open: { transition: { staggerChildren: 0.07, delayChildren: 0.12 } }
                }}
              >
                {NAV_ITEMS.map((item, idx) => (
                  <motion.li
                    key={item.label}
                    className="w-full"
                    initial={{ x: -30, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 145, damping: 23, delay: idx * 0.04 }}
                  >
                    <a
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block py-4 w-full text-center font-bold text-lg text-white hover:text-blue-300 active:text-blue-800 transition-all"
                    >
                      {item.label}
                    </a>
                  </motion.li>
                ))}
              </motion.ul>
              <div className="flex flex-col items-center gap-4 px-8 mt-auto mb-10">
                <Button
                  className="w-full text-base font-semibold py-3 bg-gradient-to-r from-blue-600 to-blue-400 text-white shadow-lg rounded-2xl"
                  asChild
                >
                  <a href="#contact" onClick={() => setMobileOpen(false)}>
                    Contact Us
                  </a>
                </Button>
                <div className="flex flex-col items-center gap-2 mt-6 text-blue-100">
                  <span className="flex items-center gap-2 text-base">
                    <Phone className="w-4 h-4" />
                    <a href={`tel:${CONTACT_PHONE.replace(/\s|\(|\)/g, "")}`} className="hover:underline">{CONTACT_PHONE}</a>
                  </span>
                  <span className="flex items-center gap-2 text-base">
                    <Mail className="w-4 h-4" />
                    <a href={`mailto:${CONTACT_EMAIL}`} className="hover:underline">{CONTACT_EMAIL}</a>
                  </span>
                </div>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Header