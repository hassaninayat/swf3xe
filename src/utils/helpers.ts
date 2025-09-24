// Utility function to format dates in "DD MMM YYYY" (e.g., 24 Sep 2025)
export function formatDate(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date
  return d.toLocaleDateString("en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  })
}

// Capitalize every word in a string
export function capitalizeWords(text: string): string {
  return text.replace(/\b\w/g, (char) => char.toUpperCase())
}

// Format phone numbers as (XXX) XXX-XXXX
export function formatPhoneNumber(phone: string): string {
  const cleaned = phone.replace(/\D/g, "")
  if (cleaned.length !== 10) return phone
  return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`
}

// Clamp a value between min and max
export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value))
}

// Return a short preview of large text (e.g. for testimonials or service summaries)
export function truncateText(text: string, maxLength = 100): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength).trimEnd() + "…"
}

// Convert an array of items to a comma-separated list (Oxford comma)
export function oxfordComma(arr: string[]): string {
  if (arr.length === 0) return ""
  if (arr.length === 1) return arr[0]
  if (arr.length === 2) return arr.join(" and ")
  return `${arr.slice(0, -1).join(", ")}, and ${arr[arr.length - 1]}`
}

// Debounce function for performance-sensitive events
export function debounce<T extends (...args: any[]) => void>(
  fn: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: NodeJS.Timeout
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => fn(...args), delay)
  }
}

// Generate a unique ID (for keys, accessibility, etc.)
export function generateUID(prefix = "id"): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}_${Date.now()}`
}

// Get initials from a person's full name
export function getInitials(name: string): string {
  const words = name.split(" ")
  if (words.length === 1) return words[0][0]?.toUpperCase() || ""
  return (
    words[0][0]?.toUpperCase() +
    (words[words.length - 1][0]?.toUpperCase() || "")
  )
}

// Format numbers with thousand separators
export function formatNumber(value: number): string {
  return value.toLocaleString("en-US")
}

// Smooth scroll to an HTML element by ID
export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" })
  }
}

const helpers = {
  formatDate,
  capitalizeWords,
  formatPhoneNumber,
  clamp,
  truncateText,
  oxfordComma,
  debounce,
  generateUID,
  getInitials,
  formatNumber,
  scrollToId,
}

export default helpers