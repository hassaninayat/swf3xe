import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom"
import { useEffect } from "react"
import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import Container from "@/components/layout/Container"
import HeroSection from "@/components/sections/HeroSection"
import AboutSection from "@/components/sections/AboutSection"
import ServicesSection from "@/components/sections/ServicesSection"
import TestimonialsSection from "@/components/sections/TestimonialsSection"
import ContactSection from "@/components/sections/ContactSection"
import FAQsSection from "@/components/sections/FAQsSection"
import BookingSection from "@/components/sections/BookingSection"

const HomePage = () => (
  <main className="relative overflow-x-hidden bg-gradient-to-br from-blue-50 to-blue-200 dark:from-neutral-950 dark:to-blue-950 min-h-screen">
    <Container>
      <div className="space-y-32 sm:space-y-40 pb-32">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <BookingSection />
        <TestimonialsSection />
        <FAQsSection />
        <ContactSection />
      </div>
    </Container>
    <div
      className="pointer-events-none fixed -z-10 left-0 top-0 w-full h-[60vh] opacity-60 dark:opacity-95"
      aria-hidden="true"
    >
      <svg className="w-full h-full" viewBox="0 0 1440 450" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="a" cx="50%" cy="50%" r="65%" fx="55%" fy="30%" gradientTransform="rotate(10)">
            <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.18" />
            <stop offset="70%" stopColor="#1E293B" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="1440" height="450" fill="url(#a)" />
      </svg>
    </div>
    <div
      className="pointer-events-none fixed right-0 bottom-0 z-0 w-[550px] h-[380px] opacity-80 blur-2xl"
      aria-hidden="true"
    >
      <div className="aspect-[5/3] w-full h-full bg-blue-500/20 dark:bg-blue-700/30 rounded-full filter blur-3xl" />
    </div>
  </main>
)

const NotFoundPage = () => (
  <main className="flex flex-col items-center justify-center h-screen bg-gradient-to-br from-blue-100 to-blue-300 dark:from-blue-950 dark:to-neutral-900 selection:bg-blue-200 selection:text-blue-900">
    <h1 className="text-6xl font-extrabold text-blue-600 dark:text-blue-400 mb-6 tracking-tight">404</h1>
    <p className="text-lg text-neutral-700 dark:text-neutral-200 mb-3">Page Not Found</p>
    <a
      href="/"
      className="px-4 py-2 rounded-xl text-white font-semibold shadow-md bg-blue-600 hover:bg-blue-700 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-500 transition"
      aria-label="Back to home"
    >
      Go Home
    </a>
  </main>
)

const App = () => {
  useEffect(() => {
    if (document.body) {
      document.body.classList.add("bg-white", "dark:bg-neutral-950", "text-neutral-900", "dark:text-neutral-50")
    }
    // Example: set scroll restoration for SPAs
    window.history.scrollRestoration = "manual"
  }, [])

  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-background selection:bg-blue-50/80 dark:selection:bg-blue-800/20 font-sans antialiased tracking-tight">
        <Header />
        <div className="flex-1 min-h-[70vh]">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  )
}

export default App