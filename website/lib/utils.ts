import { clsx, type ClassValue } from "clsx";

/** Conditional className join. */
export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs);
}

/** Format an INR price with the ₹ symbol and Indian digit grouping. */
export function formatINR(value: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}
