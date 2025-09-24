import { motion, useInView } from "framer-motion"
import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { Sparkles, Award, Briefcase, Users } from "lucide-react"
import { useRef } from "react"

const companyHistory = `
Founded in 2004, Blueprint Structures has grown from a small family operation into one of the region's most respected construction companies. 
Our journey is built on integrity, craftsmanship, and a relentless pursuit of innovation. Over the past two decades, we've completed 
dozens of iconic residential, commercial, and civic projects, always prioritizing client trust and enduring quality.
`

const missionStatement = `
To shape impactful spaces through innovation, expertise, and excellence — delivering safe, sustainable, and inspirational environments 
for communities, clients, and generations to come.
`

const companyValues = [
  {
    icon: <Sparkles size={28} className="text-blue-600 dark:text-blue-400" aria-hidden="true" />,
    title: "Innovation",
    description:
      "We embrace innovation to ensure versatile, future-proof construction solutions for our clients.",
  },
  {
    icon: <Award size={28} className="text-accent" aria-hidden="true" />,
    title: "Excellence",
    description:
      "We are dedicated to delivering excellence in craft, service, and operations at every stage of a project.",
  },
  {
    icon: <Briefcase size={28} className="text-secondary dark:text-slate-400" aria-hidden="true" />,
    title: "Integrity",
    description:
      "Acting with absolute honesty, responsibility, and respect for clients, partners, and the planet.",
  }
]

const team = [
  {
    name: "Ava Richardson",
    role: "Founder & CEO",
    image: "https://randomuser.me/api/portraits/women/50.jpg",
  },
  {
    name: "Marcus Tan",
    role: "Director of Operations",
    image: "https://randomuser.me/api/portraits/men/53.jpg",
  },
  {
    name: "Lina Novak",
    role: "Head of Design",
    image: "https://randomuser.me/api/portraits/women/52.jpg",
  },
  {
    name: "Edward Rossi",
    role: "Lead Site Engineer",
    image: "https://randomuser.me/api/portraits/men/77.jpg",
  }
]

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.65,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
}

function initial(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
}

const AboutSection = () => {
  const historyRef = useRef(null)
  const teamRef = useRef(null)
  const valuesRef = useRef(null)
  const historyInView = useInView(historyRef, { once: true, margin: "-80px" })[0]
  const teamInView = useInView(teamRef, { once: true, margin: "-80px" })[0]
  const valuesInView = useInView(valuesRef, { once: true, margin: "-80px" })[0]

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative w-full pb-12 pt-24 md:pt-32 lg:pt-40 bg-gradient-to-b from-blue-700/40 via-blue-900/60 to-neutral-950/80
      dark:bg-gradient-to-br dark:from-blue-950/90 dark:via-neutral-900/90 dark:to-black/95"
    >
      <div className="pointer-events-none absolute inset-0 z-0 opacity-60 mix-blend-screen">
        <div
          className="absolute left-1/3 top-0 h-96 w-96 bg-gradient-to-br from-blue-400/30 via-sky-200/10 to-pink-400/30 rounded-full blur-3xl"
          aria-hidden="true"
        ></div>
        <div
          className="absolute right-12 bottom-0 h-72 w-72 bg-gradient-to-tr from-blue-900/20 via-pink-300/10 to-blue-800/20 rounded-full blur-3xl"
          aria-hidden="true"
        ></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-12">
        <motion.div
          ref={historyRef}
          initial="hidden"
          animate={historyInView ? "visible" : "hidden"}
          variants={fadeUp}
          custom={0}
          className="mb-20"
        >
          <motion.h2
            id="about-title"
            className="text-4xl md:text-5xl font-extrabold tracking-tight mb-5 text-white drop-shadow-lg"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={historyInView ? { opacity: 1, scale: 1, transition: { duration: 0.65, delay: 0.07 } } : {}}
          >
            Building with Purpose: <span className="text-accent font-black">Our Story</span>
          </motion.h2>
          <motion.p
            className="max-w-3xl text-xl md:text-2xl text-blue-100/95 mb-8"
            initial={{ opacity: 0, x: -24 }}
            animate={historyInView ? { opacity: 1, x: 0, transition: { duration: 0.7, delay: 0.11 } } : {}}
          >
            {missionStatement}
          </motion.p>
          <Card className="bg-white/60 dark:bg-black/50 border-none shadow-xl backdrop-blur-lg px-8 py-7 rounded-3xl xl:max-w-3xl hover:shadow-blue-600/20 transition-shadow duration-300">
            <CardHeader>
              <CardTitle className="text-lg md:text-xl tracking-tight text-blue-900 dark:text-blue-200 font-bold mb-2">
                Our History
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-md md:text-lg text-neutral-700 dark:text-neutral-200 leading-relaxed">
                {companyHistory}
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          ref={valuesRef}
          initial="hidden"
          animate={valuesInView ? "visible" : "hidden"}
          className="mb-24"
        >
          <motion.h3
            className="text-2xl md:text-3xl font-bold tracking-tight text-white mb-7 flex items-center gap-2"
            initial={{ opacity: 0, y: 12 }}
            animate={valuesInView ? { opacity: 1, y: 0, transition: { delay: 0.03, duration: 0.54 } } : {}}
          >
            <Award size={28} className="text-accent drop-shadow-md -ml-2" aria-hidden="true" />
            Our Core Values
          </motion.h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 md:gap-7">
            {companyValues.map((val, i) => (
              <motion.div
                key={val.title}
                custom={i + 1}
                variants={fadeUp}
                initial="hidden"
                animate={valuesInView ? "visible" : "hidden"}
                className="rounded-2xl shadow-xl bg-gradient-to-br from-white/70 via-blue-100/40 to-white/60 dark:bg-gradient-to-br dark:from-black/50 dark:via-slate-900/60 dark:to-slate-800/50 p-6 
              border border-white/10 hover:scale-[1.025]  hover:-translate-y-1 transition-all duration-300 hover:shadow-blue-500/20"
                style={{ minHeight: "182px" }}
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="">{val.icon}</span>
                  <span className="block text-lg font-semibold text-blue-900 dark:text-blue-200 tracking-tight">
                    {val.title}
                  </span>
                </div>
                <p className="text-sm md:text-base text-neutral-800 dark:text-blue-100 mt-1">
                  {val.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          ref={teamRef}
          initial="hidden"
          animate={teamInView ? "visible" : "hidden"}
          variants={fadeUp}
          custom={0}
        >
          <motion.h3
            className="text-2xl md:text-3xl font-bold text-white tracking-tight mb-7 flex items-center gap-2"
            initial={{ opacity: 0, y: 12 }}
            animate={teamInView ? { opacity: 1, y: 0, transition: { delay: 0.05, duration: 0.59 } } : {}}
          >
            <Users size={28} className="text-blue-400 drop-shadow-xl" aria-hidden="true" />
            Meet the <span className="text-accent">Leadership Team</span>
          </motion.h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-6">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                custom={i + 1}
                initial="hidden"
                animate={teamInView ? "visible" : "hidden"}
                variants={fadeUp}
                className="flex flex-col items-center px-5 py-5 bg-white/20 dark:bg-gradient-to-tl dark:from-neutral-900/30 dark:to-slate-800/60
                  rounded-2xl shadow-lg hover:shadow-blue-400/15 transition-all duration-300 border border-white/10 glassmorphism"
              >
                <Avatar className="w-20 h-20 mb-3 border-4 border-blue-200/30 shadow-lg shadow-blue-600/20">
                  <AvatarImage src={member.image} alt={member.name} />
                  <AvatarFallback className="bg-blue-700/70 text-white font-bold">{initial(member.name)}</AvatarFallback>
                </Avatar>
                <span className="mt-1 font-semibold text-lg text-blue-950 dark:text-blue-100">
                  {member.name}
                </span>
                <span className="text-sm text-neutral-600 dark:text-neutral-300 mb-1">{member.role}</span>
                <Badge className="bg-blue-600 text-white outline-none border font-semibold tracking-wide">{member.role.split(" ")[0]}</Badge>
              </motion.div>
            ))}
          </div>
          <Separator className="my-5 opacity-40" />
          <motion.p
            className="text-center text-sm md:text-base max-w-2xl mx-auto text-slate-200 opacity-80"
            initial={{ opacity: 0, x: 16 }}
            animate={teamInView ? { opacity: 1, x: 0, transition: { delay: 0.18, duration: 0.42 } } : {}}
          >
            Our multidisciplinary leadership guides Blueprint Structures with decades of hands-on experience, creative vision, 
            and unwavering commitment to client success and safety.
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}

export default AboutSection