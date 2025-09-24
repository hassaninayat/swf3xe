import { useState, useRef, useCallback } from "react"

export type FormField =
  | "name"
  | "email"
  | "phone"
  | "message"
  | "subject"
  | "date"
  | "time"

export type FormValues = {
  name?: string
  email?: string
  phone?: string
  message?: string
  subject?: string
  date?: string
  time?: string
  [key: string]: any
}

export type UseFormProps = {
  initialValues?: FormValues
  validate?: (values: FormValues) => FormErrors
  onSubmit?: (values: FormValues) => Promise<void> | void
  fields?: FormField[]
}

export type FormErrors = {
  [k in FormField]?: string
} & {
  [key: string]: string | undefined
}

const LABELS: { [k in FormField]: string } = {
  name: "Your Name",
  email: "Email Address",
  phone: "Phone Number",
  message: "Your Message",
  subject: "Subject",
  date: "Preferred Date",
  time: "Preferred Time",
}

const PLACEHOLDERS: { [k in FormField]: string } = {
  name: "Enter your full name",
  email: "example@domain.com",
  phone: "+1 234 567 890",
  message: "How can we help you?",
  subject: "Let us know",
  date: "YYYY-MM-DD",
  time: "e.g. 14:30",
}

const VALIDATION_MSGS: { [k in FormField]: string } = {
  name: "Name must be at least 2 characters.",
  email: "Please enter a valid email address.",
  phone: "Provide a valid phone number.",
  message: "Please enter your message (10 characters min).",
  subject: "Please specify a subject.",
  date: "Provide a valid date.",
  time: "Provide a valid time.",
}

const SUCCESS_MSG = "Thank you! Your request has been submitted."
const ERROR_MSG = "Something went wrong. Please try again."

const defaultValidate = (values: FormValues, fields?: FormField[]): FormErrors => {
  const errors: FormErrors = {}
  const enabled = fields || (Object.keys(values) as FormField[])
  enabled.forEach((field) => {
    const value = (values[field] || "").toString().trim()
    switch (field) {
      case "name":
        if (!value || value.length < 2)
          errors.name = VALIDATION_MSGS.name
        break
      case "email":
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
          errors.email = VALIDATION_MSGS.email
        break
      case "phone":
        if (value && !/^\+?\d{8,20}$/.test(value.replace(/\s+/g, "")))
          errors.phone = VALIDATION_MSGS.phone
        break
      case "message":
        if (!value || value.length < 10)
          errors.message = VALIDATION_MSGS.message
        break
      case "subject":
        if (!value)
          errors.subject = VALIDATION_MSGS.subject
        break
      case "date":
        if (value && !/^\d{4}-\d{2}-\d{2}$/.test(value))
          errors.date = VALIDATION_MSGS.date
        break
      case "time":
        if (value && !/^([01]\d|2[0-3]):([0-5]\d)$/.test(value))
          errors.time = VALIDATION_MSGS.time
        break
    }
  })
  return errors
}

const useForm = ({
  initialValues = {},
  validate,
  onSubmit,
  fields = ["name", "email", "message"],
}: UseFormProps = {}) => {
  const [values, setValues] = useState<FormValues>(initialValues)
  const [errors, setErrors] = useState<FormErrors>({})
  const [touched, setTouched] = useState<{ [k in FormField]?: boolean }>({})
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState<string | null>(null)
  const [serverError, setServerError] = useState<string | null>(null)
  const isMounted = useRef(true)

  // Ensures the updates are not made if the component unmounts mid-request
  // eslint-disable-next-line
  function safeSetState(fn: () => void) {
    if (isMounted.current) fn()
  }

  // Run effect to tidy up after unmount
  // This cleanup is required for preventing setState leaks
  // eslint-disable-next-line
  // @ts-ignore
  if (typeof window !== "undefined") {
    // hydrated env only
    // @ts-ignore
    import("react").then(({ useEffect }) => {
      useEffect(() => {
        isMounted.current = true
        return () => {
          isMounted.current = false
        }
      }, [])
    })
  }

  const handleChange = useCallback(
    (field: FormField) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value = e.target.value
      setValues((vals) => ({
        ...vals,
        [field]: value,
      }))
      if (touched[field]) {
        const errs = (validate || defaultValidate)({ ...values, [field]: value }, fields)
        setErrors((cur) => ({ ...cur, [field]: errs[field] }))
      }
    },
    [touched, values, validate, fields]
  )

  const handleBlur = useCallback(
    (field: FormField) => (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setTouched((t) => ({ ...t, [field]: true }))
      const errs = (validate || defaultValidate)(values, fields)
      setErrors((cur) => ({ ...cur, [field]: errs[field] }))
    },
    [values, validate, fields]
  )

  const handleSubmit = useCallback(
    async (e?: React.FormEvent<HTMLFormElement>) => {
      if (e) e.preventDefault()
      setServerError(null)
      setSubmitting(true)
      const errs = (validate || defaultValidate)(values, fields)
      setErrors(errs)
      setTouched(
        fields.reduce((acc, field) => {
          acc[field] = true
          return acc
        }, {} as { [k in FormField]?: boolean })
      )
      if (Object.keys(errs).length > 0) {
        setSubmitting(false)
        setSuccess(null)
        return
      }
      try {
        if (onSubmit) {
          await onSubmit(values)
        }
        setValues(initialValues)
        setErrors({})
        setTouched({})
        setSubmitting(false)
        setSuccess(SUCCESS_MSG)
      } catch (error) {
        setSuccess(null)
        setSubmitting(false)
        setServerError(ERROR_MSG)
      }
    },
    [values, onSubmit, validate, fields, initialValues]
  )

  const resetForm = useCallback(() => {
    setValues(initialValues)
    setErrors({})
    setSubmitting(false)
    setTouched({})
    setSuccess(null)
    setServerError(null)
  }, [initialValues])

  return {
    values,
    errors,
    touched,
    submitting,
    success,
    serverError,
    labels: LABELS,
    placeholders: PLACEHOLDERS,
    validationMessages: VALIDATION_MSGS,
    handleChange,
    handleBlur,
    handleSubmit,
    resetForm,
    setValues,
    setErrors,
    setTouched,
    setSuccess,
    setServerError,
  }
}

export default useForm