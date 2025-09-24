import { useState, useCallback } from "react"

type ValidationRules<T> = {
  [K in keyof T]?: {
    required?: boolean | { value: boolean; message: string }
    pattern?: { value: RegExp; message: string }
    minLength?: { value: number; message: string }
    maxLength?: { value: number; message: string }
    custom?: (value: T[K], values: T) => string | undefined
  }
}

type ErrorBag<T> = Partial<Record<keyof T, string>>

interface UseFormOptions<T> {
  initialValues: T
  validation?: ValidationRules<T>
  onSubmit?: (values: T) => void | Promise<void>
}

const getValidationError = <T>(
  name: keyof T,
  value: any,
  values: T,
  rules?: ValidationRules<T>
): string | undefined => {
  if (!rules || !rules[name]) return undefined
  const fieldRules = rules[name]
  if (!fieldRules) return undefined

  if (fieldRules.required) {
    const req =
      typeof fieldRules.required === "boolean"
        ? { value: fieldRules.required, message: "This field is required." }
        : fieldRules.required
    if (req.value && (!value || (typeof value === "string" && value.trim() === ""))) {
      return req.message
    }
  }
  if (value && fieldRules.pattern && !fieldRules.pattern.value.test(value)) {
    return fieldRules.pattern.message
  }
  if (
    value &&
    typeof value === "string" &&
    fieldRules.minLength &&
    value.length < fieldRules.minLength.value
  ) {
    return fieldRules.minLength.message
  }
  if (
    value &&
    typeof value === "string" &&
    fieldRules.maxLength &&
    value.length > fieldRules.maxLength.value
  ) {
    return fieldRules.maxLength.message
  }
  if (fieldRules.custom) {
    const customMsg = fieldRules.custom(value, values)
    if (customMsg) {
      return customMsg
    }
  }
  return undefined
}

function useForm<T extends Record<string, any>>({
  initialValues,
  validation,
  onSubmit,
}: UseFormOptions<T>) {
  const [values, setValues] = useState<T>(initialValues)
  const [errors, setErrors] = useState<ErrorBag<T>>({})
  const [touched, setTouched] = useState<Partial<Record<keyof T, boolean>>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isValid, setIsValid] = useState(true)

  const validate = useCallback(
    (toValidateValues: T = values) => {
      const validationResults: ErrorBag<T> = {}
      if (validation) {
        (Object.keys(validation) as Array<keyof T>).forEach((key) => {
          const error = getValidationError(key, toValidateValues[key], toValidateValues, validation)
          if (error) validationResults[key] = error
        })
      }
      setErrors(validationResults)
      setIsValid(Object.keys(validationResults).length === 0)
      return validationResults
    },
    [validation, values]
  )

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | { name: keyof T; value: any }) => {
      const name = "target" in e ? (e.target.name as keyof T) : e.name
      const value = "target" in e ? e.target.value : e.value
      setValues((oldValues) => ({ ...oldValues, [name]: value }))
      // Validate on change for better UX
      if (validation && validation[name]) {
        const error = getValidationError(name, value, { ...values, [name]: value }, validation)
        setErrors((errs) => ({ ...errs, [name]: error }))
      }
    },
    [validation, values]
  )

  const handleBlur = useCallback(
    (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const name = e.target.name as keyof T
      setTouched((t) => ({ ...t, [name]: true }))
      if (validation && validation[name]) {
        const error = getValidationError(name, values[name], values, validation)
        setErrors((errs) => ({ ...errs, [name]: error }))
      }
    },
    [validation, values]
  )

  const reset = useCallback(() => {
    setValues(initialValues)
    setErrors({})
    setTouched({})
    setIsSubmitting(false)
    setIsValid(true)
  }, [initialValues])

  const handleSubmit = useCallback(
    async (e?: React.FormEvent<HTMLFormElement>) => {
      if (e) e.preventDefault()
      setIsSubmitting(true)
      const validationResults = validate()
      if (Object.keys(validationResults).length === 0) {
        setIsValid(true)
        if (onSubmit) await onSubmit(values)
      } else {
        setIsValid(false)
      }
      setIsSubmitting(false)
    },
    [validate, onSubmit, values]
  )

  return {
    values,
    errors,
    touched,
    isSubmitting,
    isValid,
    handleChange,
    handleBlur,
    handleSubmit,
    reset,
    setValues,
    setErrors,
    setTouched,
    validate,
  }
}

export default useForm