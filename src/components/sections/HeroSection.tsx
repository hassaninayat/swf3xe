import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

const HERO_BG_IMAGE =
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1500&q=80"

const HEADLINE = "Building the Foundations of Tomorrow"
const SUBHEADLINE =
  "From blueprint to reality: expert construction services for bold visions, modern businesses, and dream homes. Reliable. Innovative. Exceptional."
const CTA_TEXT = "Request a Free Quote"
const CTA_LINK = "#contact"

const overlayGradient =
  "bg-gradient-to-br from-blue-900/60 via-blue-800/40 to-blue-900/80"

const containerMotion = {
  hidden: { opacity: 0, y: 48 },
  show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] } },
}

const textMotion = {
  hidden: { opacity: 0, y: 16 },
  show: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
}

function HeroSection() {
  return (
    <section
      className="relative w-full min-h-[75vh] flex items-center justify-center bg-black overflow-hidden select-none"
      aria-label="Hero Banner"
    >
      {/* Background image overlay & gradient */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0"
      >
        <img
          src={HERO_BG_IMAGE}
          alt=""
          className="w-full h-full object-cover object-center brightness-75 scale-105 transition duration-700"
          loading="eager"
          draggable="false"
        />
        <div
          className={`absolute inset-0 ${overlayGradient} mix-blend-multiply backdrop-blur-xl transition duration-700`}
        />
        {/* Decorative geometric overlays */}
        <div className="absolute left-1/2 top-3/4 w-[480px] h-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none z-10
          bg-gradient-to-r from-sky-700/40 via-blue-400/25 to-indigo-500/10 blur-3xl opacity-30" 
          aria-hidden="true"
        />
        <div className="absolute right-6 top-12 w-24 h-24 rounded-xl bg-blue-400/10 blur-xl opacity-50"
          aria-hidden="true"
        />
        <div className="absolute left-10 bottom-16 w-32 h-32 rounded-2xl bg-primary/20 blur-2xl opacity-40"
          aria-hidden="true"
        />
      </div>
      {/* Content container */}
      <motion.div
        variants={containerMotion}
        initial="hidden"
        animate="show"
        className="relative z-20 flex flex-col items-center text-center px-4 md:px-8 w-full max-w-3xl"
        tabIndex={-1}
        aria-live="polite"
      >
        <motion.h1
          variants={textMotion}
          custom={1}
          initial="hidden"
          animate="show"
          className="text-3xl sm:text-5xl md:text-6xl tracking-tight font-extrabold text-white drop-shadow-lg bg-gradient-to-r from-accent via-blue-300 to-blue-100 bg-clip-text text-transparent dark:from-blue-300 dark:to-blue-100"
        >
          {HEADLINE}
        </motion.h1>
        <motion.p
          variants={textMotion}
          custom={2}
          initial="hidden"
          animate="show"
          className="mt-4 md:mt-6 text-base sm:text-xl md:text-2xl font-light text-white/90 leading-relaxed max-w-2xl"
        >
          {SUBHEADLINE}
        </motion.p>
        <motion.div
          variants={textMotion}
          custom={3}
          initial="hidden"
          animate="show"
          className="mt-8"
        >
          <Button
            asChild
            size="lg"
            className="rounded-full shadow-xl shadow-blue-400/10 bg-primary hover:bg-primary/80 transition-all duration-200 active:scale-95 focus-visible:outline-white/80 border-2 border-primary/40 text-lg px-8 py-4 font-semibold tracking-wide"
            aria-label={CTA_TEXT}
          >
            <a href={CTA_LINK} tabIndex={0}>
              {CTA_TEXT}
            </a>
          </Button>
        </motion.div>
      </motion.div>
      {/* Subtle floating particles or interactive elements - example dots */}
      <div className="pointer-events-none absolute inset-0 z-20">
        <span className="absolute bottom-16 left-1/4 w-3 h-3 bg-primary rounded-full opacity-40 blur-[1.5px] animate-pulse" />
        <span className="absolute top-20 right-1/5 w-2 h-2 bg-accent rounded-full opacity-60 blur-sm animate-bounce" />
        <span className="absolute bottom-32 right-1/5 w-4 h-4 bg-white/40 rounded-full opacity-20 blur-md animate-pulse" />
      </div>
    </section>
  )
}

export default HeroSection