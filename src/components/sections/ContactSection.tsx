import { motion } from "framer-motion"
import { Mail, Phone, MapPin } from "lucide-react"
import ContactForm from "@/components/forms/ContactForm"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"

const COMPANY_INFO = {
  name: "Skyline BuildCo",
  address: "1233 Urban Avenue, Suite 400, Blue City, NY 10011",
  email: "contact@skylinebuildco.com",
  phone: "+1 (555) 908-1234",
  mapLink: "https://www.google.com/maps?q=1233+Urban+Avenue+Blue+City+NY+10011",
  mapEmbedSrc:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3023.634392387254!2d-73.9959827!3d40.7418953!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259af18a467f3%3A0xef1646ee681c8041!2s1233%20Urban%20Avenue%2C%20Blue%20City%2C%20NY%2010011!5e0!3m2!1sen!2sus!4v1717536453462!5m2!1sen!2sus",
}

const contactVariants = {
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
}

const ContactSection = () => {
  return (
    <section
      id="contact"
      className="relative bg-gradient-to-br from-blue-50 via-white to-blue-100 dark:from-blue-950 dark:via-neutral-950 dark:to-blue-900 py-20 border-t border-b border-blue-500/5"
      aria-labelledby="contact-heading"
    >
      {/* Glassy floating effect background blob */}
      <motion.div
        className="absolute top-8 -left-24 w-80 h-80 bg-blue-400 opacity-30 rounded-full blur-3xl pointer-events-none select-none"
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
      />
      {/* Main Content */}
      <motion.div
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.5 }}
        variants={contactVariants}
        className="max-w-6xl mx-auto xl:px-8 px-4 z-10 relative"
      >
        <div className="mb-14 text-center lg:max-w-3xl mx-auto flex flex-col items-center space-y-2">
          <Badge variant="secondary" className="mb-3 px-4 py-1 text-xs font-medium uppercase tracking-widest bg-blue-600/10 text-blue-700 dark:text-blue-300 dark:bg-blue-900/20 backdrop-blur-md">
            Contact Us
          </Badge>
          <h2
            id="contact-heading"
            className="text-3xl md:text-4xl font-extrabold tracking-tight text-blue-950 dark:text-blue-100 leading-tight"
          >
            Connect With <span className="bg-gradient-to-r from-blue-600 via-blue-400 to-accent bg-clip-text text-transparent">Skyline BuildCo</span>
          </h2>
          <p className="mt-2 text-lg text-neutral-600 dark:text-neutral-300">
            Ready to build your vision? Reach out—we'll turn your ideas into reality. Call, email, or use the form &rarr;
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-10 lg:gap-20 items-stretch">
          {/* Contact Details Card */}
          <Card className="shadow-lg shadow-blue-400/10 bg-blue-50/65 dark:bg-blue-900/50 border-0 rounded-3xl backdrop-blur-xl">
            <CardContent className="py-9 px-7 flex flex-col gap-7">
              <div>
                <h3 className="text-xl font-semibold text-blue-900 dark:text-blue-200 mb-3">Contact Information</h3>
                <Separator className="mb-5 dark:bg-blue-600/15 bg-blue-700/10" />
                <ul className="space-y-5">
                  <li className="flex items-start gap-4">
                    <span
                      className="inline-flex flex-shrink-0 items-center justify-center bg-blue-600/80 dark:bg-blue-700/60 h-12 w-12 rounded-xl shadow-inner shadow-blue-600/10"
                      aria-hidden="true"
                    >
                      <MapPin className="h-6 w-6 text-blue-50 dark:text-blue-300" />
                    </span>
                    <div>
                      <span className="font-medium text-neutral-700 dark:text-blue-100">Visit us:</span>
                      <br />
                      <a
                        href={COMPANY_INFO.mapLink}
                        className="underline hover:text-blue-700 dark:hover:text-blue-300 transition"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="View on Google Maps"
                      >
                        {COMPANY_INFO.address}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <span
                      className="inline-flex flex-shrink-0 items-center justify-center bg-blue-600/80 dark:bg-blue-700/60 h-12 w-12 rounded-xl shadow-inner shadow-blue-600/10"
                      aria-hidden="true"
                    >
                      <Phone className="h-6 w-6 text-blue-50 dark:text-blue-300" />
                    </span>
                    <div>
                      <span className="font-medium text-neutral-700 dark:text-blue-100">Call us:</span>
                      <br />
                      <a
                        href={`tel:${COMPANY_INFO.phone.replace(/[^+\d]/g, "")}`}
                        className="underline hover:text-blue-700 dark:hover:text-blue-300 transition"
                        aria-label={`Call ${COMPANY_INFO.phone}`}
                      >
                        {COMPANY_INFO.phone}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <span
                      className="inline-flex flex-shrink-0 items-center justify-center bg-blue-600/80 dark:bg-blue-700/60 h-12 w-12 rounded-xl shadow-inner shadow-blue-600/10"
                      aria-hidden="true"
                    >
                      <Mail className="h-6 w-6 text-blue-50 dark:text-blue-300" />
                    </span>
                    <div>
                      <span className="font-medium text-neutral-700 dark:text-blue-100">Email:</span>
                      <br />
                      <a
                        href={`mailto:${COMPANY_INFO.email}`}
                        className="underline hover:text-blue-700 dark:hover:text-blue-300 transition"
                        aria-label={`Email ${COMPANY_INFO.email}`}
                      >
                        {COMPANY_INFO.email}
                      </a>
                    </div>
                  </li>
                </ul>
              </div>
              <Separator className="my-2 dark:bg-blue-200/10" />
              <div>
                <h4 className="text-base font-semibold text-blue-950 dark:text-blue-200 mb-1">Our HQ on Map:</h4>
                <div className="rounded-xl overflow-hidden border border-blue-500/10 shadow-md shadow-blue-400/5 aspect-[16/9] bg-neutral-100 dark:bg-blue-950/40">
                  <iframe
                    title="Skyline BuildCo Location"
                    src={COMPANY_INFO.mapEmbedSrc}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    aria-label="Skyline BuildCo Office on Map"
                    className="w-full h-52 sm:h-44 md:h-48 lg:h-40 border-0"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0, transition: { duration: 0.9, ease: 'easeOut' } }}
            viewport={{ once: true, amount: 0.3 }}
            className="flex flex-col h-full"
          >
            <Card className="w-full h-full shadow-xl shadow-blue-500/10 bg-white/95 dark:bg-blue-950/90 rounded-3xl backdrop-blur-md border-0 flex flex-col justify-center">
              <CardContent className="py-10 px-8">
                <h3 className="text-xl font-semibold text-blue-900 dark:text-blue-100 mb-2">Let's start your next project</h3>
                <p className="mb-6 text-neutral-600 dark:text-neutral-300">
                  Send us a message and our experts will get in touch promptly.
                </p>
                <ContactForm />
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </motion.div>
      {/* Soft blue fading radial highlight */}
      <div className="pointer-events-none absolute -bottom-32 right-0 w-[400px] h-[170px] rounded-full shadow-2xl shadow-blue-400/25 opacity-70 blur-2xl bg-blue-400/10 z-0" />
    </section>
  )
}

export default ContactSection