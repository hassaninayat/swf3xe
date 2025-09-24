import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { motion } from "framer-motion"
import { Sparkles, Info, ChevronDown } from "lucide-react"

const faqs = [
  {
    question: "What services does your construction company offer?",
    answer:
      "We provide end-to-end construction services, including pre-construction planning, general contracting, project management, renovations, and complete new builds for both residential and commercial projects.",
  },
  {
    question: "Are your projects covered by warranties?",
    answer:
      "Absolutely. All our construction projects are backed by comprehensive warranties, ensuring peace of mind and lasting quality for our clients.",
  },
  {
    question: "How do I request a quote for my project?",
    answer:
      "You can request a detailed quote by filling out our contact form or giving us a call. Our project managers will reach out within 24 hours to discuss your requirements and provide a transparent, itemized estimate.",
  },
  {
    question: "Is your team licensed and insured?",
    answer:
      "Yes, every member of our construction team is fully licensed, certified, and insured in compliance with industry regulations—guaranteeing safety and professionalism at every stage.",
  },
  {
    question: "Can I see examples of your previous work?",
    answer:
      "Of course! Please visit our Project Portfolio section on this website to explore a diverse range of completed residential, commercial, and specialty construction projects.",
  },
  {
    question: "What sets your construction company apart from others?",
    answer:
      "We are committed to quality craftsmanship, timely completion, transparent communication, and using innovative, sustainable materials and techniques to deliver projects that exceed expectations.",
  },
  {
    question: "How do you ensure on-time and on-budget delivery?",
    answer:
      "Our experienced project management team uses advanced scheduling software, proactive risk assessment, and regular progress reports to ensure every phase stays on track and within budget guidelines.",
  },
  {
    question: "Do you provide design or planning services?",
    answer:
      "Yes! In addition to construction, we collaborate closely with leading architects and designers to offer comprehensive design-build solutions from the very first concept through final construction.",
  },
  {
    question: "Who will be my point of contact during the build?",
    answer:
      "You'll have a dedicated project manager who is your go-to contact. They'll keep you updated, coordinate progress, and handle any questions throughout the project lifecycle.",
  },
  {
    question: "Are your services eco-friendly?",
    answer:
      "We prioritize sustainable construction practices, integrating green materials, energy-efficient systems, and environmentally responsible methods across all our projects.",
  },
]

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.05 * i, duration: 0.45, ease: "easeOut" },
  }),
}

const FAQsSection = () => {
  return (
    <section
      id="faqs"
      aria-labelledby="faqs-title"
      className="relative z-20 py-20 px-4 bg-gradient-to-br from-blue-50/60 via-white to-blue-100/20 dark:from-neutral-900/80 dark:via-neutral-950 dark:to-blue-900/30"
    >
      <div className="mx-auto max-w-3xl flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "circOut" }}
          viewport={{ once: true }}
          className="relative mb-8"
        >
          <div className="absolute -top-7 left-1/2 -translate-x-1/2 pointer-events-none opacity-85">
            <Sparkles size={42} className="text-blue-400 dark:text-blue-400/70 animate-pulse drop-shadow-md" aria-hidden />
          </div>
          <h2
            id="faqs-title"
            className="text-3xl md:text-4xl font-bold tracking-tight text-blue-900 dark:text-blue-200 text-center mb-2"
          >
            Frequently Asked <span className="text-blue-600 dark:text-blue-400">Questions</span>
          </h2>
          <p className="max-w-xl mx-auto mt-2 text-md text-blue-700/90 dark:text-blue-200/80 text-center font-medium">
            Your questions matter. Here are answers to the things our clients ask us most about working with our construction team.
          </p>
        </motion.div>

        <div className="w-full mt-6">
          <Accordion
            type="single"
            collapsible
            className="rounded-2xl shadow-2xl bg-white/70 dark:bg-black/40 border border-blue-200/60 dark:border-blue-950/40 transition shadow-blue-200 dark:shadow-blue-900/35"
          >
            {faqs.map((faq, i) => (
              <motion.div
                key={faq.question}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                variants={fadeIn}
              >
                <AccordionItem
                  value={`faq-${i}`}
                  className="group px-5 md:px-8 py-3 md:py-4 border-b border-blue-200/30 dark:border-blue-800/10 last:border-none rounded-lg hover:bg-blue-50/60 dark:hover:bg-blue-950/75 transition"
                >
                  <AccordionTrigger
                    className="
                      font-semibold md:text-lg
                      flex items-center gap-3 
                      focus-visible:outline-none
                      group-hover:text-blue-700 dark:group-hover:text-blue-300
                      text-blue-900 dark:text-blue-100
                      transition
                      aria-expanded:text-blue-700 dark:aria-expanded:text-blue-300
                    "
                  >
                    <Info className="mr-1 flex-shrink-0 h-5 w-5 text-blue-400 dark:text-blue-500" aria-hidden />
                    {faq.question}
                    <ChevronDown
                      className="ml-auto transition-transform duration-200 group-aria-expanded:rotate-180 text-blue-300 dark:text-blue-500"
                      aria-hidden
                    />
                  </AccordionTrigger>
                  <AccordionContent
                    className="
                      text-blue-700 dark:text-blue-300 text-sm md:text-base leading-relaxed
                      bg-white/30 dark:bg-blue-950/20 rounded-b-xl mt-2 px-2 py-3 ring-1 ring-blue-100/50 dark:ring-blue-900/20 shadow-inner
                      transition
                    "
                  >
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}

export default FAQsSection