import React, { useRef, useState } from "react"
import { motion } from "framer-motion"
import { CalendarDays, Clock, CheckCircle, XCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useForm } from "@/hooks/useForm"
import FormInput from "@/components/forms/FormInput"
import FormTextarea from "@/components/forms/FormTextarea"
import { Label } from "@/components/ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import { cn } from "@/utils/helpers"
import { format } from "date-fns"

type BookingFormValues = {
  name: string
  email: string
  phone: string
  projectType: string
  notes: string
  date: Date | null
  time: string
}

const initialValues: BookingFormValues = {
  name: "",
  email: "",
  phone: "",
  projectType: "",
  notes: "",
  date: null,
  time: "",
}

const availableTimes = [
  "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
  "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM"
]

const validate = (values: BookingFormValues) => {
  const errors: Partial<Record<keyof BookingFormValues, string>> = {}
  if (!values.name) errors.name = "Name is required"
  if (!values.email) {
    errors.email = "Email is required"
  } else if (!/\S+@\S+\.\S+/.test(values.email)) {
    errors.email = "Enter a valid email"
  }
  if (!values.phone) {
    errors.phone = "Phone is required"
  } else if (!/^[\d\-\+\s\(\)]{8,}$/.test(values.phone)) {
    errors.phone = "Enter a valid phone"
  }
  if (!values.projectType) errors.projectType = "Project type is required"
  if (!values.date) errors.date = "Please select a date"
  if (!values.time) errors.time = "Please select a time"
  return errors
}

const BookingSection = () => {
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState("")
  const {
    values,
    errors,
    handleChange,
    handleBlur,
    handleSubmit,
    setFieldValue,
    isSubmitting,
    resetForm,
  } = useForm<BookingFormValues>({
    initialValues,
    validate,
    onSubmit: (data) => {
      setTimeout(() => {
        setSuccess(true)
        resetForm()
        setTimeout(() => setSuccess(false), 3000)
      }, 1200)
    },
  })

  // For scroll to form interaction on desktop
  const formRef = useRef<HTMLFormElement>(null)

  return (
    <section
      id="booking"
      aria-labelledby="booking-title"
      className="relative py-20 lg:py-28 bg-gradient-to-br from-blue-950 via-blue-800 to-blue-700 dark:from-blue-950 dark:via-blue-900 dark:to-blue-950 overflow-hidden isolate"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.07 }}
        viewport={{ once: true }}
        className="absolute inset-0 z-0 pointer-events-none"
      >
        <div className="absolute -top-40 -left-28 w-96 h-96 bg-blue-400/10 rounded-full blur-2xl shadow-[0_0_240px_60px_theme('colors.blue.300')]" aria-hidden="true" />
        <div className="absolute -bottom-32 -right-24 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl shadow-[0_0_200px_40px_theme('colors.indigo.600')]" aria-hidden="true" />
        <div className="absolute left-1/2 top-1/2 w-[68vw] h-[110vh] rotate-45 bg-gradient-to-br from-blue-600/10 to-blue-950/20 dark:from-blue-400/10 dark:to-blue-900/10 rounded-full blur-xl z-0 -translate-x-1/2 -translate-y-1/2" aria-hidden="true" />
      </motion.div>
      <div className="relative z-10 container mx-auto flex flex-col items-center gap-16">
        <motion.header
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.25 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto text-center"
        >
          <div className="inline-flex gap-2 items-center mb-2">
            <CalendarDays className="w-6 h-6 text-blue-400" />
            <span className="text-lg font-semibold tracking-widest uppercase bg-gradient-to-r from-blue-400 to-blue-300 bg-clip-text text-transparent">
              Book an Appointment
            </span>
          </div>
          <h2
            id="booking-title"
            className="text-4xl md:text-5xl font-extrabold tracking-tight text-white drop-shadow-lg mb-3"
          >
            Schedule Your Free <span className="text-blue-400">Consultation</span>
          </h2>
          <p className="text-lg text-blue-100/90 font-medium mt-3">
            Let’s discuss your next construction project! Pick a date convenient for you and our experts will get in touch for a free project planning session.
          </p>
        </motion.header>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.36 }}
          viewport={{ once: true }}
          className="w-full md:max-w-xl mx-auto"
        >
          <Card className={cn(
            "bg-gradient-to-br from-white/80 to-blue-50/60 dark:from-blue-900/70 dark:to-slate-900/60 border-blue-200/20 dark:border-blue-700/25 shadow-2xl shadow-blue-600/5 rounded-3xl p-0"
          )}>
            <CardHeader className="bg-white/40 dark:bg-blue-950/60 rounded-t-3xl border-b border-blue-200/20 dark:border-blue-700/20 p-5">
              <CardTitle className="flex items-center gap-2 text-blue-900 dark:text-blue-200 text-[22px]">
                <CalendarDays className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                Appointment Form
              </CardTitle>
            </CardHeader>
            <CardContent className="py-8 px-6 md:px-8">
              <form
                ref={formRef}
                aria-label="Booking form"
                onSubmit={handleSubmit}
                className="flex flex-col gap-4"
                data-testid="booking-form"
                autoComplete="off"
              >
                <FormInput
                  id="name"
                  label="Full Name"
                  placeholder="Jane Carpenter"
                  value={values.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={errors.name}
                  required
                  aria-required="true"
                  className="bg-white/60 dark:bg-blue-950/55"
                />
                <FormInput
                  id="email"
                  label="Email"
                  type="email"
                  placeholder="you@email.com"
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={errors.email}
                  required
                  aria-required="true"
                  className="bg-white/60 dark:bg-blue-950/55"
                />
                <FormInput
                  id="phone"
                  label="Phone Number"
                  placeholder="+1 555 0123 567"
                  value={values.phone}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={errors.phone}
                  required
                  aria-required="true"
                  className="bg-white/60 dark:bg-blue-950/55"
                />
                <FormInput
                  id="projectType"
                  label="Type of Project"
                  placeholder="Home Renovation, Commercial Build, etc."
                  value={values.projectType}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={errors.projectType}
                  required
                  aria-required="true"
                  className="bg-white/60 dark:bg-blue-950/55"
                />
                <div className="flex flex-col gap-3 md:flex-row md:gap-4 my-2">
                  <div className="w-full">
                    <Label htmlFor="date" className="font-medium text-blue-900 dark:text-blue-200 mb-1">
                      Appointment Date
                    </Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          type="button"
                          variant="outline"
                          className={cn(
                            "w-full justify-start text-left font-semibold py-2 px-3 border border-blue-200/40 dark:border-blue-700/25 bg-white/70 dark:bg-blue-950/50 focus:ring-2 focus:ring-blue-400/60 transition",
                            !values.date && "text-neutral-400",
                          )}
                          aria-haspopup="dialog"
                          aria-expanded={!!values.date}
                          tabIndex={0}
                          id="date-picker"
                        >
                          <CalendarDays className="w-5 h-5 mr-2 text-blue-500" aria-label="Calendar icon" />
                          {values.date
                            ? format(values.date, "EEEE, MMMM d, yyyy")
                            : "Select a date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent align="start" className="w-auto p-0 bg-white/90 dark:bg-blue-900/80 border-blue-200/30 dark:border-blue-700/25 rounded-xl shadow-2xl ring-1 ring-blue-300/5">
                        <Calendar
                          mode="single"
                          selected={values.date || undefined}
                          onSelect={d => setFieldValue("date", d)}
                          disabled={date => date < new Date()}
                          className="rounded-md"
                          aria-label="Appointment date calendar"
                        />
                      </PopoverContent>
                    </Popover>
                    <p className="text-xs mt-1 min-h-[20px] text-rose-500 font-medium">{errors.date || "\u00A0"}</p>
                  </div>
                  <div className="w-full">
                    <Label htmlFor="time" className="font-medium text-blue-900 dark:text-blue-200 mb-1">
                      Appointment Time
                    </Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          type="button"
                          variant="outline"
                          className={cn(
                            "w-full justify-start text-left font-semibold py-2 px-3 border border-blue-200/50 dark:border-blue-700/20 bg-white/70 dark:bg-blue-950/50 focus:ring-2 focus:ring-blue-400/60 transition",
                            !values.time && "text-neutral-400",
                          )}
                          aria-haspopup="listbox"
                          aria-expanded={!!values.time}
                          tabIndex={0}
                          id="time-picker"
                        >
                          <Clock className="w-5 h-5 mr-2 text-blue-500" aria-label="Clock icon" />
                          {values.time || "Select a time"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent align="start" className="w-56 bg-white/90 dark:bg-blue-900/90 border-blue-200/40 dark:border-blue-700/20 rounded-xl shadow-2xl p-1 ring-1 ring-blue-100/5">
                        <ul role="listbox" className="grid gap-1 p-1">
                          {availableTimes.map((slot) => (
                            <li key={slot}>
                              <Button
                                type="button"
                                variant={values.time === slot ? "secondary" : "ghost"}
                                className={cn(
                                  values.time === slot
                                    ? "bg-blue-500 text-white hover:bg-blue-600"
                                    : "bg-white dark:bg-blue-950 hover:bg-blue-100 dark:hover:bg-blue-800 text-blue-950 dark:text-blue-200",
                                  "w-full justify-start rounded-md py-2 px-4 text-lg transition"
                                )}
                                aria-selected={values.time === slot}
                                onClick={() => setFieldValue("time", slot)}
                                tabIndex={0}
                              >
                                {slot}
                              </Button>
                            </li>
                          ))}
                        </ul>
                      </PopoverContent>
                    </Popover>
                    <p className="text-xs mt-1 min-h-[20px] text-rose-500 font-medium">{errors.time || "\u00A0"}</p>
                  </div>
                </div>
                <FormTextarea
                  id="notes"
                  label="Project Details (Optional)"
                  placeholder="Share a few details about your project or specific requests..."
                  value={values.notes}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={errors.notes}
                  className="min-h-[110px] bg-white/60 dark:bg-blue-950/55"
                />

                {success && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.93, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    className="flex items-center gap-2 mb-3 text-green-600 dark:text-green-400 font-semibold bg-green-100/70 dark:bg-green-900/50 px-4 py-2 rounded-xl shadow shadow-green-200/20"
                    role="status"
                  >
                    <CheckCircle className="w-5 h-5" />
                    Your booking has been submitted!
                  </motion.div>
                )}

                {error && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.93, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 12 }}
                    className="flex items-center gap-2 mb-3 text-rose-700 dark:text-rose-400 font-semibold bg-rose-100/80 dark:bg-rose-900/40 px-4 py-2 rounded-xl shadow-sm"
                    role="alert"
                  >
                    <XCircle className="w-5 h-5 flex-shrink-0" />
                    {error}
                  </motion.div>
                )}

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-2 py-3 text-lg font-bold bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white tracking-wide rounded-2xl shadow-lg shadow-blue-500/15 transition border-2 border-blue-300/15 dark:border-blue-800/15 focus:outline-none focus:ring-2 focus:ring-blue-400 ring-offset-2 ring-offset-blue-100 dark:ring-offset-blue-950"
                  aria-busy={isSubmitting}
                  aria-label="Submit your booking"
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="inline-block w-4 h-4 border-2 border-b-2 rounded-full border-white/50 border-b-blue-400 animate-spin" />
                      Booking...
                    </span>
                  ) : (
                    <>
                      <CheckCircle className="w-5 h-5 mr-2" />
                      Book Appointment
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}

export default BookingSection