import React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Building2,
  HardHat,
  Ruler,
  Wrench,
  Blueprint,
  Paintbrush2,
  Trees,
  ChevronRight,
} from "lucide-react"

const services = [
  {
    label: "General Contracting",
    desc: "Comprehensive project management for residential and commercial builds. We handle everything—from planning to hand-over—with a relentless focus on safety and quality.",
    icon: <Building2 className="text-blue-600 dark:text-blue-400 w-8 h-8 drop-shadow-lg" aria-hidden="true" />,
    slug: "/services/general-contracting",
    accent: "Expertise",
  },
  {
    label: "Project Planning & Permitting",
    desc: "Expert assistance navigating zoning, engineering, and code requirements. Ensure your project starts right, with flawless documentation and approvals.",
    icon: <Blueprint className="text-blue-500 dark:text-blue-300 w-8 h-8" aria-hidden="true" />,
    slug: "/services/planning-permitting",
    accent: "Planning",
  },
  {
    label: "Design & Architecture",
    desc: "Innovative architectural design and custom plan creation with a client-first mindset. Realize your vision with sustainable, efficient spaces.",
    icon: <Ruler className="text-indigo-500 dark:text-blue-300 w-8 h-8" aria-hidden="true" />,
    slug: "/services/design-architecture",
    accent: "Creative",
  },
  {
    label: "Renovation & Remodeling",
    desc: "Transform old spaces into beautiful, functional environments. We manage kitchen, bathroom, and full-property renovations with minimal disruption.",
    icon: <Wrench className="text-blue-700 dark:text-blue-500 w-8 h-8" aria-hidden="true" />,
    slug: "/services/renovation-remodeling",
    accent: "Refresh",
  },
  {
    label: "Interior & Exterior Finishes",
    desc: "Meticulous painting, flooring, tiling, and façade treatments to bring personality and durability to every project, inside and out.",
    icon: <Paintbrush2 className="text-[#40b0f5] dark:text-blue-400 w-8 h-8" aria-hidden="true" />,
    slug: "/services/interior-exterior-finishes",
    accent: "Detailing",
  },
  {
    label: "Landscape Construction",
    desc: "Create inviting outdoor living spaces with stonework, decking, and plantings. Combining craftsmanship with sustainability and beauty.",
    icon: <Trees className="text-green-600 dark:text-green-400 w-8 h-8" aria-hidden="true" />,
    slug: "/services/landscape-construction",
    accent: "Nature",
  },
  {
    label: "Site Safety & Management",
    desc: "Premium site supervision and safety systems in full compliance with modern standards. We protect people, property, and process.",
    icon: <HardHat className="text-yellow-500 dark:text-yellow-400 w-8 h-8" aria-hidden="true" />,
    slug: "/services/site-safety-management",
    accent: "Safety",
  },
]

function ServicesSection() {
  return (
    <section id="services" className="py-20 relative bg-gradient-to-br from-blue-50 via-white to-blue-100 dark:from-blue-950 dark:via-slate-900 dark:to-[#19203b] overflow-x-clip">
      {/* Glass/blur decorative layers */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[90vw] h-32 rounded-3xl bg-white/70 dark:bg-blue-800/20 shadow-2xl shadow-blue-100 dark:shadow-blue-950 blur-[50px] z-0"
      />
      {/* Section Heading */}
      <div className="relative z-10 max-w-3xl mx-auto mb-12 text-center">
        <Badge
          className="bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200 uppercase mb-5 tracking-widest text-xs animate-fade-in"
        >
          What We Do
        </Badge>
        <h2 className="font-bold text-4xl md:text-5xl bg-gradient-to-br from-blue-700 via-blue-500 to-blue-300 dark:from-blue-300 dark:via-blue-400 dark:to-blue-200 bg-clip-text text-transparent transition-colors tracking-tight animate-fade-in-up">
          Full-Spectrum Construction Services
        </h2>
        <p className="mt-4 text-gray-700 dark:text-slate-300 text-lg max-w-2xl mx-auto animate-fade-in-long">
          From vision to reality, our team delivers premium solutions at every step of your project. Discover our range of services that set us apart in construction excellence.
        </p>
      </div>
      {/* Services Grid */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {services.map((service, i) => (
          <Card
            key={service.label}
            className="relative group bg-white/75 dark:bg-blue-900/30 border-0 backdrop-blur-lg shadow-lg dark:shadow-blue-900/30 hover:shadow-2xl hover:-translate-y-2 transition-all ease-out duration-300 overflow-visible"
            tabIndex={0}
            aria-label={service.label}
          >
            <span className="absolute -top-4 left-1/2 -translate-x-1/2">
              <span className="block rounded-2xl shadow-inner p-4 bg-white/80 dark:bg-blue-800/60 border border-blue-100 dark:border-blue-900/60 mb-2 group-hover:scale-105 transition-transform">
                {service.icon}
              </span>
            </span>
            <CardHeader className="items-center pt-12 pb-0 space-y-1">
              <CardTitle className="text-lg font-semibold text-blue-900 dark:text-white tracking-tight text-center">
                {service.label}
              </CardTitle>
              <Badge
                variant="outline"
                className="mx-auto bg-blue-50/50 dark:bg-blue-900/30 backdrop-blur-md text-blue-700 dark:text-blue-200 font-semibold rounded-md tracking-wide text-xs"
              >
                {service.accent}
              </Badge>
            </CardHeader>
            <CardContent className="mt-3 px-6 pb-6 pt-2 flex flex-col flex-1">
              <p className="text-gray-700 dark:text-blue-100 text-md text-center">
                {service.desc}
              </p>
              <Button
                variant="link"
                size="sm"
                asChild
                className="group/link relative mt-6 text-blue-700 dark:text-blue-200 font-semibold mx-auto"
                tabIndex={0}
                aria-label={`Learn more about ${service.label}`}
              >
                <a href={service.slug} className="flex items-center gap-1 group-hover/link:underline">
                  Learn More
                  <ChevronRight className="ml-1 w-4 h-4 transition-transform group-hover/link:translate-x-1" />
                </a>
              </Button>
            </CardContent>
            {/* Floating blue orb decorative */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-2 top-2 w-4 h-4 rounded-full bg-blue-200 dark:bg-blue-700 blur-lg opacity-60"
            />
            {/* Subtle animated accent border */}
            <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-blue-400 group-hover:shadow-[0_0_25px_-8px_rgb(78_156_255/0.5)] group-hover:opacity-100 opacity-0 pointer-events-none transition-all duration-300" />
          </Card>
        ))}
      </div>
    </section>
  )
}

export default ServicesSection