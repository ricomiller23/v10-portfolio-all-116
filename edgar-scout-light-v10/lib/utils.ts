import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatFormType(type?: string) {
  if (!type) return "Form 4";
  if (type === "S1") return "S-1";
  if (type === "S1A") return "S-1/A";
  if (type === "SC13D") return "13D";
  if (type === "SC13G") return "13G";
  if (type.startsWith("F")) return type.replace("F", "Form ");
  return type;
}
