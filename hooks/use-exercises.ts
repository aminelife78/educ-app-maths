"use client"

import { useState } from "react"

interface ExerciseData {
  title: string
  className: string
  professionalSituation: string
  questions: Array<{
    content: string
    expectedAnswer: string
    showAnswer: boolean
  }>
}

export function useExercises() {
  const [loading, setLoading] = useState(false)

  const createExercise = async (exerciseData: ExerciseData) => {
    setLoading(true)
    try {
      const response = await fetch("/api/exercises", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(exerciseData),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || "Erreur lors de la création")
      }

      return await response.json()
    } finally {
      setLoading(false)
    }
  }

  const updateExercise = async (id: string, exerciseData: ExerciseData) => {
    setLoading(true)
    try {
      const response = await fetch(`/api/exercises/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(exerciseData),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || "Erreur lors de la modification")
      }

      return await response.json()
    } finally {
      setLoading(false)
    }
  }

  const deleteExercise = async (id: string) => {
    setLoading(true)
    try {
      const response = await fetch(`/api/exercises/${id}`, {
        method: "DELETE",
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || "Erreur lors de la suppression")
      }

      return await response.json()
    } finally {
      setLoading(false)
    }
  }

  return {
    createExercise,
    updateExercise,
    deleteExercise,
    loading,
  }
}
