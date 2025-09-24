import { useState } from "react"
import { motion } from "framer-motion"
import { toast } from "react-hot-toast"
import { Mail, User, MessageCircle, CheckCircle, AlertCircle, Loader2 } from "lucide-react"
import FormInput from "./FormInput"
import FormTextarea from "./FormTextarea"
import { Button } from "@/components/ui/button"

interface ContactFormValues {
  name: string
  email: string
  message: string
}

const initialValues: ContactFormValues = {
  name: "",
  email: "",
  message: "",
}

const validate = (values: ContactFormValues) => {
  const errors: Partial<ContactFormValues> = {}

  if (!values.name.trim()) {
    errors.name = "Please enter your name."
  } else if (values.name.length < 2) {
    errors.name = "Name should be at least 2 characters."
  }

  if (!values.email.trim()) {
    errors.email = "Please enter your email address."
  } else if (
    !/^([a-zA-Z0-9_\.\-])+\@(([a-zA-Z0-9\-])+\.)([a-zA-Z0-9]{2,4})+$/.test(values.email)
  ) {
    errors.email = "Enter a valid email address."
  }

  if (!values.message.trim()) {
    errors.message = "Please enter your message."
  } else if (values.message.length < 10) {
    errors.message = "Message should be at least 10 characters."
  }

  return errors
}

const ContactForm = () => {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState<Partial<ContactFormValues>>({})
  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setValues((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name } = e.target
    setTouched((prev) => ({ ...prev, [name]: true }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const nextErrors = validate(values)
    setTouched({ name: true, email: true, message: true })
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length === 0) {
      setIsSubmitting(true)
      setTimeout(() => {
        setIsSubmitting(false)
        setSubmitted(true)
        toast.success("Thank you for reaching out! We'll get back to you soon.")
        setValues(initialValues)
        setTimeout(() => setSubmitted(false), 3500)
      }, 1850)
    } else {
      toast.error("Please fix the errors highlighted in the form.")
    }
  }

  return (
    <motion.form
      aria-labelledby="contact-form-title"
      onSubmit={handleSubmit}
      className="relative z-10 w-full max-w-xl mx-auto px-6 py-10 rounded-2xl bg-gradient-to-br from-blue-400/95 via-blue-800/85 to-secondary/90 dark:from-blue-900/90 dark:to-blue-950/95 backdrop-blur-xl drop-shadow-2xl shadow-blue-700/15 border border-blue-600/10"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.68, ease: [0.42, 0, 0.48, 1] }}
      tabIndex={-1}
      autoComplete="off"
      noValidate
      >
      <h2
        id="contact-form-title"
        className="text-3xl font-extrabold tracking-tight mb-5 bg-gradient-to-r from-blue-600 via-accent to-blue-300 dark:from-blue-300 dark:to-blue-700 bg-clip-text text-transparent"
      >
        Let's Build Together
      </h2>
      <p className="mb-8 text-neutral-900/80 dark:text-white/80 text-base sm:text-lg">Have a project or question? Reach out and our team will respond promptly.</p>

      <div className="space-y-6">
        <FormInput
          icon={User}
          label="Full Name"
          name="name"
          value={values.name}
          placeholder="Enter your name"
          onChange={handleChange}
          onBlur={handleBlur}
          aria-required
          error={touched.name && errors.name ? errors.name : undefined}
          autoComplete="name"
          inputClass="focus:ring-2 focus:ring-blue-400 dark:focus:ring-blue-500 transition-all duration-200"
        />

        <FormInput
          icon={Mail}
          label="Email Address"
          name="email"
          value={values.email}
          placeholder="email@company.com"
          onChange={handleChange}
          onBlur={handleBlur}
          aria-required
          error={touched.email && errors.email ? errors.email : undefined}
          autoComplete="email"
          inputClass="focus:ring-2 focus:ring-blue-400 dark:focus:ring-blue-500 transition-all duration-200"
          type="email"
        />

        <FormTextarea
          icon={MessageCircle}
          label="Message"
          name="message"
          value={values.message}
          placeholder="Tell us about your project or inquiry"
          onChange={handleChange}
          onBlur={handleBlur}
          minRows={4}
          aria-required
          error={touched.message && errors.message ? errors.message : undefined}
          textareaClass="focus:ring-2 focus:ring-blue-400 dark:focus:ring-blue-500 transition-all duration-200"
        />
      </div>

      <motion.div
        className="mt-8 flex items-center justify-end gap-4"
        initial={false}
        animate={isSubmitting ? { opacity: 0.65 } : { opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <Button
          type="submit"
          size="lg"
          disabled={isSubmitting}
          className="inline-flex items-center gap-2 bg-blue-700 hover:bg-blue-800 active:bg-blue-900 focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none focus-visible:ring-offset-2 dark:bg-blue-900 dark:hover:bg-blue-800 transition-all duration-200 font-semibold px-8 rounded-full text-lg shadow-lg"
          aria-label={isSubmitting ? "Sending..." : "Submit form"}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin text-accent" aria-hidden />
              Sending...
            </>
          ) : (
            <>
              <CheckCircle className="w-5 h-5 text-accent" aria-hidden />
              Send Message
            </>
          )}
        </Button>
      </motion.div>

      <AnimateStatus submitted={submitted} />

      {/* Accessibility message region */}
      <div aria-live="polite" role="status" className="sr-only">
        {Object.values(errors).filter(Boolean).length > 0 ? "There are errors in the form." : submitted ? "Form successfully submitted." : ""}
      </div>
    </motion.form>
  )
}

function AnimateStatus({ submitted }: { submitted: boolean }) {
  return (
    <motion.div
      aria-live="polite"
      className="absolute top-4 right-4 z-20"
      initial={false}
      animate={submitted ? "visible" : "hidden"}
      variants={{
        visible: {
          opacity: 1,
          scale: 1,
          y: 0,
          pointerEvents: "auto",
          transition: { type: "spring", duration: 0.65 }
        },
        hidden: {
          opacity: 0,
          scale: 0.85,
          y: -16,
          pointerEvents: "none",
          transition: { type: "spring", duration: 0.48 }
        }
      }}
    >
      {submitted && (
        <div className="flex items-center px-4 py-2 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 shadow-blue-900/35 shadow-xl border border-blue-400/30 gap-3 animate-in fade-in slide-in-from-top-2">
          <CheckCircle className="w-6 h-6 text-accent" aria-hidden />
          <span className="text-white font-semibold">Message sent!</span>
        </div>
      )}
    </motion.div>
  )
}

export default ContactForm