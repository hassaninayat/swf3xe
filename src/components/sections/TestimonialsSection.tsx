import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Star } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { useInView } from "react-intersection-observer"

const testimonials = [
  {
    name: "Laura Williams",
    role: "Homeowner",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    stars: 5,
    quote:
      "From concept to completion, every detail was carefully managed and the final result exceeded our expectations. The transparency and constant communication from the team made the process smooth and stress-free.",
  },
  {
    name: "Daniel Kim",
    role: "Commercial Developer",
    avatar: "https://randomuser.me/api/portraits/men/34.jpg",
    stars: 5,
    quote:
      "Working with this construction company was a seamless experience. Our office space was delivered ahead of schedule and the quality of craftmanship is remarkable. Highly recommend to anyone needing reliable partners.",
  },
  {
    name: "Emily Brown",
    role: "Interior Designer",
    avatar: "https://randomuser.me/api/portraits/women/68.jpg",
    stars: 4,
    quote:
      "Their attention to detail and openness to collaborative problem-solving sets them apart from the rest. My clients were thrilled with the transformation we achieved for their home renovation.",
  },
  {
    name: "Michael Rodriguez",
    role: "Property Investor",
    avatar: "https://randomuser.me/api/portraits/men/43.jpg",
    stars: 5,
    quote:
      "Outstanding workmanship and integrity! They delivered what they promised and kept us updated at every milestone. A dependable partner on my construction projects for years.",
  },
]

function getStarRating(count: number) {
  return (
    <div className="flex items-center gap-[2px]">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          size={18}
          className={`transition text-blue-400 dark:text-blue-400 ${
            i < count ? "fill-blue-400" : "fill-none stroke-blue-400/30"
          } drop-shadow`}
          aria-label={i < count ? "Star filled" : "Star outline"}
        />
      ))}
    </div>
  )
}

const sectionVariants = {
  hidden: { opacity: 0, y: 72 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.26, 0.64, 0.34, 0.97], staggerChildren: 0.14 } },
}

const cardVariants = {
  hidden: { opacity: 0, scale: 0.96, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { delay: 0.1 + i * 0.14, duration: 0.7, ease: "easeOut" },
  }),
}

const TestimonialsSection = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.13 })

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-section-title"
      ref={ref}
      className="relative py-24 md:py-32 bg-gradient-to-br from-blue-50 via-white to-blue-100 dark:from-blue-950/90 dark:via-neutral-950 dark:to-blue-950/75 transition-colors"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 flex h-full select-none justify-center opacity-50 md:opacity-75 blur-2xl will-change-transform z-0">
        <div className="w-[80vw] rounded-full bg-gradient-to-tr from-blue-300/40 to-violet-200/25 dark:from-blue-800/50 dark:to-blue-400/10 aspect-[3/1]" />
      </div>
      <div className="relative z-10 mx-auto max-w-7xl px-4 md:px-8 flex flex-col items-center">
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={sectionVariants}
          className="w-full text-center"
        >
          <motion.h2
            variants={sectionVariants}
            id="testimonials-section-title"
            className="font-extrabold tracking-tight text-3xl md:text-4xl text-blue-950 dark:text-blue-100"
          >
            What Our Clients Say
          </motion.h2>
          <motion.p
            variants={sectionVariants}
            className="mt-2 mb-10 text-lg md:text-xl text-gray-700 dark:text-blue-200/80"
          >
            Building trust through our work. Read what partners and clients have to say about us.
          </motion.p>
        </motion.div>
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={sectionVariants}
          className="grid w-full grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4"
        >
          <AnimatePresence>
            {testimonials.map((testimonial, idx) => (
              <motion.div
                key={testimonial.name}
                custom={idx}
                initial="hidden"
                animate="visible"
                exit="hidden"
                variants={cardVariants}
                className="flex"
              >
                <Card
                  className={
                    "group flex flex-1 flex-col transition-all rounded-3xl shadow-2xl shadow-blue-200/20 dark:shadow-blue-950/40 bg-white/75 dark:bg-blue-900/70 backdrop-blur-lg border-blue-100 dark:border-blue-700/40 px-2 py-1.5 hover:-translate-y-2 hover:scale-[1.025] hover:shadow-blue-300/50 hover:shadow-2xl focus:outline-none focus:ring-4 focus:ring-blue-200/40"
                  }
                  tabIndex={0}
                  aria-label={`Testimonial of ${testimonial.name}, ${testimonial.role}`}
                >
                  <CardHeader className="flex flex-col items-center p-5 pb-2 gap-2">
                    <Avatar className="h-14 w-14 ring-4 ring-blue-300/60 dark:ring-blue-800/60 shadow-lg">
                      <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                      <AvatarFallback>{testimonial.name.slice(0, 2).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <CardTitle className="text-lg font-bold text-blue-900 dark:text-blue-100 tracking-tight">
                      {testimonial.name}
                    </CardTitle>
                    <div className="text-xs font-medium tracking-wide text-blue-600 dark:text-blue-200/70 uppercase">
                      {testimonial.role}
                    </div>
                    <div aria-label={`Rated ${testimonial.stars} out of 5`} className="mt-1">
                      {getStarRating(testimonial.stars)}
                    </div>
                  </CardHeader>
                  <CardContent className="px-4 pb-5 pt-2 ring-inset flex-1 flex items-center">
                    <blockquote className="relative font-medium italic text-zinc-600 dark:text-zinc-100/80 text-base min-h-[60px] select-text">
                      <SparkleBG />
                      “{testimonial.quote}”
                    </blockquote>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        <div className="w-full flex items-center justify-center mt-12 md:mt-16">
          <div className="flex gap-4">
            <span className="inline-flex items-center px-4 py-2 rounded-full border border-blue-200 dark:border-blue-800 text-blue-600 text-xs font-semibold bg-white/75 dark:bg-blue-950/40 backdrop-blur-md shadow-sm">
              <Star size={16} className="mr-2 fill-blue-400 text-blue-400" />
              Nearly 200 construction projects delivered
            </span>
            <span className="inline-flex items-center px-4 py-2 rounded-full border border-blue-200 dark:border-blue-800 text-blue-600 text-xs font-semibold bg-white/75 dark:bg-blue-950/40 backdrop-blur-md shadow-sm">
              Rated 4.9 / 5 by clients
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

function SparkleBG() {
  return (
    <span
      aria-hidden="true"
      className="absolute -left-1.5 -top-2 z-[0] opacity-60 pointer-events-none blur-[1.5px]"
    >
      <svg width="32" height="20" fill="none" viewBox="0 0 40 16">
        <circle cx="16" cy="10" r="8" fill="url(#paint0_radial_1)" />
        <circle cx="7" cy="15" r="2.5" fill="url(#paint0_radial_2)" />
        <defs>
          <radialGradient id="paint0_radial_1" cx="0" cy="0" r="1" gradientTransform="translate(16 10) scale(8)" gradientUnits="userSpaceOnUse">
            <stop stopColor="#60A5FA" />
            <stop offset="1" stopColor="#60A5FA" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="paint0_radial_2" cx="0" cy="0" r="1" gradientTransform="translate(7 15) scale(2.5)" gradientUnits="userSpaceOnUse">
            <stop stopColor="#8B5CF6" />
            <stop offset="1" stopColor="#6366F1" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>
    </span>
  )
}

export default TestimonialsSection