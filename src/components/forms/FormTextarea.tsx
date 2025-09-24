import * as React from "react"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

type FormTextareaProps = {
  id: string
  label: string
  name?: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void
  onBlur?: (e: React.FocusEvent<HTMLTextAreaElement>) => void
  placeholder?: string
  required?: boolean
  disabled?: boolean
  maxLength?: number
  minLength?: number
  autoComplete?: string
  error?: string
  describedBy?: string
  className?: string
}

const FormTextarea: React.FC<FormTextareaProps> = ({
  id,
  label,
  name,
  value,
  onChange,
  onBlur,
  placeholder,
  required = false,
  disabled = false,
  maxLength,
  minLength,
  autoComplete,
  error,
  describedBy,
  className
}) => {
  const inputBorder = error
    ? "border-destructive/80 dark:border-destructive"
    : "border-muted-foreground/15 dark:border-muted";
  const errorId = error ? `${id}-error` : undefined;
  return (
    <div className={`w-full flex flex-col gap-2 ${className || ""}`}>
      <Label
        htmlFor={id}
        className="font-medium text-base tracking-wide text-primary dark:text-primary"
      >
        {label}
        {required && (
          <span className="text-destructive text-lg align-middle ml-1">*</span>
        )}
      </Label>
      <Textarea
        id={id}
        name={name || id}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        maxLength={maxLength}
        minLength={minLength}
        autoComplete={autoComplete}
        aria-required={required}
        aria-invalid={!!error}
        aria-describedby={errorId || describedBy}
        className={`transition-colors duration-200 resize-vertical border-2 ${inputBorder} bg-white/85 dark:bg-black/80 shadow-md dark:shadow-blue-900/40 text-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent placeholder:text-slate-400 dark:placeholder:text-neutral-500 rounded-lg min-h-[120px]`}
      />
      {error && (
        <span
          id={errorId}
          className="text-destructive text-sm font-medium flex items-center gap-1 animate-shake"
          aria-live="polite"
        >
          <svg
            className="w-4 h-4 text-destructive"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12A9 9 0 1 1 3 12a9 9 0 0 1 18 0Z"></path>
          </svg>
          {error}
        </span>
      )}
    </div>
  )
}

export default FormTextarea