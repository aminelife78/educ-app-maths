import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function generateExerciseCode(): string {
  // Générer un code de 6 caractères alphanumériques
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
  let result = ""
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return result
}

export function getStudentSession() {
  if (typeof window === "undefined") return null

  try {
    const session = localStorage.getItem("studentSession")
    return session ? JSON.parse(session) : null
  } catch {
    return null
  }
}

export function getStudentId(): string {
  const session = getStudentSession()
  return session?.studentId || ""
}
