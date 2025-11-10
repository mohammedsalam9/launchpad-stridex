import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format a number as Indian Rupees.
 *
 * Usage: formatCurrency(4999) => "₹4,999.00"
 */
export function formatCurrency(amount: number | string, opts?: { locale?: string; currency?: string }) {
  const value = typeof amount === "string" ? parseFloat(amount) : amount;
  if (Number.isNaN(value)) return "";
  const locale = opts?.locale ?? "en-IN";
  const currency = opts?.currency ?? "INR";
  return new Intl.NumberFormat(locale, { style: "currency", currency }).format(value);
}
