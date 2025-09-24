import * as React from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { AnimatePresence, motion } from "framer-motion"

type FormInputProps = {
  name: string
  label: string
  type?: React.HTMLInputTypeAttribute
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void
  error?: string
  placeholder?: string
  iconLeft?: React.ReactNode
  required?: boolean
  autoComplete?: string
  disabled?: boolean
  minLength?: number
  maxLength?: number
  className?: string
}

const FormInput: React.FC<FormInputProps> = ({
  name,
  label,
  type = "text",
  value,
  onChange,
  onBlur,
  error,
  placeholder,
  iconLeft,
  required = false,
  autoComplete,
  disabled = false,
  minLength,
  maxLength,
  className
}) => {
  const inputId = React.useId()

  return (
    <div className={`flex w-full flex-col gap-1.5 ${className ?? ""}`}>
      <Label 
        htmlFor={inputId} 
        className="text-base font-semibold text-blue-700 dark:text-blue-400"
      >
        {label}{required && <span aria-hidden className="text-red-500 ml-1">*</span>}
      </Label>
      <div className="relative flex items-stretch group">
        {iconLeft && (
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-blue-600 dark:text-blue-300">
            {iconLeft}
          </div>
        )}
        <Input
          id={inputId}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          autoComplete={autoComplete}
          required={required}
          disabled={disabled}
          minLength={minLength}
          maxLength={maxLength}
          aria-invalid={!!error}
          aria-describedby={error ? `${inputId}-error` : undefined}
          className={`transition-all duration-200
            ${iconLeft ? "pl-10" : ""}
            ${error
              ? "ring-2 ring-red-500 border-red-500 focus:ring-red-600 dark:ring-red-500"
              : "focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 border-blue-100 dark:border-blue-800"}
            shadow-md dark:shadow-none bg-white/60 dark:bg-slate-900/60 outline-none
            rounded-lg placeholder:text-blue-400 dark:placeholder:text-blue-500
            focus:bg-white dark:focus:bg-slate-900
          `}
        />
      </div>
      <AnimatePresence>
        {error && (
          <motion.span
            id={`${inputId}-error`}
            className="text-xs mt-0.5 text-red-600 font-medium px-2"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            role="alert"
          >
            {error}
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  )
}

export default FormInput