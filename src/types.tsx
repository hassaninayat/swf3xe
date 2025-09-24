import React, { useState, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { motion } from "framer-motion"
import { Search, ChevronDown } from "lucide-react"

type FAQCategory = {
  title: string
  slug: string
}

type FAQItem = {
  id: string
  question: string
  answer: string
  categorySlug: string
  popular?: boolean
  keywords?: string[]
}

const categories: FAQCategory[] = [
  { title: "General", slug: "general" },
  { title: "Services", slug: "services" },
  { title: "Project Process", slug: "project-process" },
  { title: "Payments", slug: "payments" },
  { title: "Aftercare", slug: "aftercare" },
]

const faqItems: FAQItem[] = [
  {
    id: "faq1",
    question: "What types of construction services do you offer?",
    answer: "We provide a comprehensive range of services from architectural planning, site work, and building implementation to renovation and project management. Our team is equipped to deliver both residential and commercial projects of any scale.",
    categorySlug: "services",
    popular: true,
    keywords: ["services", "types", "construction"],
  },
  {
    id: "faq2",
    question: "How can I get a project quote?",
    answer: "Contact us using our inquiry form or by phone. Our experts will review your project requirements, set up a consultation if needed, and deliver a detailed quote tailored to your needs.",
    categorySlug: "general",
    popular: true,
    keywords: ["quote", "estimate", "price"],
  },
  {
    id: "faq3",
    question: "Are you licensed and insured?",
    answer: "Yes, we are fully licensed and insured for all project types. Copies of insurance certificates and license numbers are available upon request.",
    categorySlug: "general",
    popular: true,
    keywords: ["license", "insured", "legal"],
  },
  {
    id: "faq4",
    question: "Do you provide project management?",
    answer: "Absolutely. We offer turn-key project management services, ensuring clear timelines, budget adherence, and smooth onsite operations from start to finish.",
    categorySlug: "services",
    keywords: ["management", "oversight", "turn-key"],
  },
  {
    id: "faq5",
    question: "How long does a typical construction project take?",
    answer: "Project timelines vary depending on the complexity and scale, but a typical residential construction project ranges from 3 to 9 months. We provide time estimates during our initial consultation.",
    categorySlug: "project-process",
    popular: true,
    keywords: ["timelines", "duration", "scheduling"],
  },
  {
    id: "faq6",
    question: "Can you handle renovation projects?",
    answer: "Yes. Our team specializes in both ground-up construction and renovations for existing structures, ensuring seamless integration of new features.",
    categorySlug: "services",
    keywords: ["renovation", "remodel", "upgrade"],
  },
  {
    id: "faq7",
    question: "What is your payment schedule?",
    answer: "Generally, payments are structured based on project milestones. You'll receive a clear and detailed payment schedule tailored to your specific agreement.",
    categorySlug: "payments",
    keywords: ["payments", "financing", "billing"],
  },
  {
    id: "faq8",
    question: "What should I do if I have issues after project completion?",
    answer: "We offer ongoing aftercare and support. If any issues arise post-completion, please contact our team and we'll arrange a follow-up service call at your convenience.",
    categorySlug: "aftercare",
    keywords: ["aftercare", "warranty", "support"],
  },
  {
    id: "faq9",
    question: "How do you ensure project quality?",
    answer: "Quality is our priority. We source premium materials and employ highly skilled professionals. Each project is rigorously inspected at every key milestone to ensure standards exceed industry regulations.",
    categorySlug: "project-process",
    keywords: ["quality", "materials", "inspection"],
  },
  {
    id: "faq10",
    question: "Can I view past projects before deciding?",
    answer: "Yes, you can browse our project portfolio online or request references to speak with past clients about their experience working with us.",
    categorySlug: "general",
    keywords: ["portfolio", "past", "references"],
  },
]

const FAQSSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [search, setSearch] = useState<string>("")
  const normalizedSearch = search.trim().toLowerCase()

  const filteredFAQs = useMemo(() => {
    let result = faqItems
    if (selectedCategory && selectedCategory !== "all") {
      result = result.filter(item => item.categorySlug === selectedCategory)
    }
    if (normalizedSearch.length > 0) {
      result = result.filter(item =>
        item.question.toLowerCase().includes(normalizedSearch) ||
        item.answer.toLowerCase().includes(normalizedSearch) ||
        (item.keywords && item.keywords.join(" ").toLowerCase().includes(normalizedSearch))
      )
    }
    return result
  }, [selectedCategory, normalizedSearch])

  const popularFaqs = useMemo(() =>
    faqItems.filter(item => item.popular), []
  )

  return (
    <section
      id="faqs"
      aria-labelledby="faqs-heading"
      className="relative overflow-hidden py-20 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 dark:from-blue-950 dark:via-blue-900 dark:to-blue-800"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, type: "spring", bounce: 0.25 }}
        viewport={{ once: true }}
        className="container px-4 mx-auto max-w-5xl"
      >
        <Card className="glassmorphic-faq w-full bg-white/5 dark:bg-white/10 border border-white/10 backdrop-blur-xl shadow-2xl shadow-blue-600/10 md:p-10 p-5 rounded-3xl">
          <CardHeader className="flex flex-col items-center text-center mb-5">
            <CardTitle
              id="faqs-heading"
              className="text-4xl font-bold text-blue-900 dark:text-blue-200 tracking-tighter mb-2"
            >
              Frequently Asked Questions
            </CardTitle>
            <p className="text-lg text-muted-foreground mb-3 max-w-prose">
              Everything you need to know about partnering with us for your construction project.
              Can&apos;t find your answer? <a href="#contact" className="text-primary underline underline-offset-4 hover:text-blue-400 transition-colors">Contact us</a>
            </p>
          </CardHeader>
          <motion.div
            className="mb-6 max-w-xl mx-auto flex flex-col md:flex-row md:items-center gap-3"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0, y: 50 },
              visible: { opacity: 1, y: 0, transition: { delay: 0.25, duration: 0.7, type: "spring" } }
            }}
          >
            <label htmlFor="faq-search" className="sr-only">
              Search FAQs
            </label>
            <div className="flex w-full items-center shadow-sm bg-white/50 dark:bg-blue-950 rounded-lg px-3 py-2 gap-2 border border-white/10">
              <Search size={20} className="text-blue-600 dark:text-blue-200" aria-hidden="true" />
              <Input
                id="faq-search"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search questions..."
                className="flex-1 bg-transparent border-0 focus:ring-0 text-blue-900 dark:text-blue-200 font-medium"
                type="search"
                aria-label="Search questions"
              />
            </div>
            <div className="flex flex-nowrap flex-row items-center gap-2 flex-1 justify-end">
              <button
                aria-label="Show all categories"
                onClick={() => setSelectedCategory("all")}
                className={`transition font-medium text-sm px-4 py-2 rounded-full border ${selectedCategory === "all"
                  ? "bg-blue-600 text-white shadow-lg"
                  : "bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-100 border-transparent hover:bg-blue-200/60"
                  }`}
              >All</button>
              {categories.map(cat => (
                <button
                  key={cat.slug}
                  aria-label={`Show category ${cat.title}`}
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`transition font-medium text-sm px-4 py-2 rounded-full border ${selectedCategory === cat.slug
                    ? "bg-blue-600 text-white shadow-lg"
                    : "bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-100 border-transparent hover:bg-blue-200/60"
                    }`}
                >{cat.title}</button>
              ))}
            </div>
          </motion.div>
          {/* Popular / Suggestion Badge Row */}
          {(!normalizedSearch && selectedCategory === "all" && popularFaqs.length > 0) && (
            <div className="hidden md:flex flex-wrap gap-3 mb-6 justify-center max-w-2xl mx-auto">
              {popularFaqs.map(faq => (
                <Badge
                  key={faq.id}
                  className="px-3 py-2 bg-blue-200 dark:bg-blue-700/60 text-blue-900 dark:text-blue-100 tracking-normal border border-blue-400/40 hover:bg-blue-300/80 hover:scale-105 shadow transition-transform cursor-pointer"
                  tabIndex={0}
                  aria-label={`Jump to question: ${faq.question}`}
                  onClick={() => {
                    const el = document.getElementById(faq.id)
                    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" })
                  }}
                  onKeyDown={e => {
                    if (e.key === "Enter" || e.key === " ") {
                      const el = document.getElementById(faq.id)
                      if (el) el.scrollIntoView({ behavior: "smooth", block: "center" })
                    }
                  }}
                  role="button"
                >
                  {faq.question}
                </Badge>
              ))}
            </div>
          )}
          {/* Accordion List */}
          <div className="mt-2">
            <Accordion type="multiple" className="w-full" aria-label="Frequently asked questions">
              {filteredFAQs.length === 0 && (
                <div
                  className="py-12 text-center text-gray-500 dark:text-blue-200 text-lg"
                  aria-live="polite"
                  aria-atomic="true"
                >
                  <span>No results found for your search.&nbsp;
                    <a href="#contact" className="underline text-primary hover:text-blue-400">Contact our experts for help.</a>
                  </span>
                </div>
              )}
              {filteredFAQs.map(faq => (
                <AccordionItem
                  value={faq.id}
                  key={faq.id}
                  className="mb-4 bg-white/40 dark:bg-blue-900/40 p-0 border-0 rounded-2xl shadow-lg shadow-blue-600/5 overflow-hidden"
                  id={faq.id}
                  aria-labelledby={`faq-question-${faq.id}`}
                >
                  <motion.div
                    className="flex items-start"
                    layout
                  >
                    <AccordionTrigger
                      className="flex flex-1 focus-visible:ring-4 focus-visible:ring-blue-300/40 px-5 py-4 cursor-pointer font-semibold text-blue-900 dark:text-blue-50 bg-transparent transition-all rounded-lg group text-lg"
                      id={`faq-question-${faq.id}`}
                      aria-controls={`faq-answer-${faq.id}`}
                    >
                      {faq.question}
                      {faq.popular && (
                        <Badge className="ml-2 px-2 py-1 text-xs bg-blue-400/90 text-white rounded-full animate-pulse-shadow">
                          Popular
                        </Badge>
                      )}
                      <ChevronDown className="ml-auto opacity-80 group-data-[state=open]:rotate-180 transition-transform duration-200" aria-hidden="true" />
                    </AccordionTrigger>
                  </motion.div>
                  <AccordionContent
                    className="pl-8 pr-6 pb-5 pt-0 text-[1rem] text-blue-800 dark:text-blue-200"
                    id={`faq-answer-${faq.id}`}
                    aria-labelledby={`faq-question-${faq.id}`}
                    tabIndex={0}
                  >
                    <motion.div
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, type: "tween" }}
                    >
                      {faq.answer}
                    </motion.div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
            <div className="h-8" aria-hidden="true" />
          </div>
        </Card>
      </motion.div>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -right-32 blur-3xl opacity-50 z-0"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.6, scale: 1.15 }}
        transition={{ repeat: Infinity, repeatType: "loop", duration: 8, ease: "easeInOut" }}
        style={{
          width: 320, height: 450,
          background: "linear-gradient(110deg, oklch(85% 0.23 240) 0%, oklch(80% 0.18 260) 50%, oklch(72% 0.14 220) 90%)",
          borderRadius: "42% 38% 66% 49%/49% 68% 39% 52%"
        }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -left-32 blur-3xl opacity-40 z-0"
        initial={{ opacity: 0, scale: 1.2 }}
        animate={{ opacity: 0.48, scale: 1.15 }}
        transition={{ repeat: Infinity, repeatType: "loop", duration: 12, ease: "easeInOut", delay: 3 }}
        style={{
          width: 270, height: 320,
          background: "linear-gradient(150deg, oklch(95% 0.22 222) 0%, oklch(92% 0.19 246) 75%, oklch(78% 0.17 245) 100%)",
          borderRadius: "47% 44% 60% 43%/48% 56% 47% 55%"
        }}
      />
    </section>
  )
}

export default FAQSSection