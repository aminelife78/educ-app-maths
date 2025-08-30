"use client"

import { useState } from "react"

interface SaveAnswerData {
  questionId: string
  studentId: string
  content: string
}

export function useStudentAnswers() {
  const [loading, setLoading] = useState(false)

  const saveAnswer = async (data: SaveAnswerData) => {
    setLoading(true)
    try {
      const response = await fetch(`/api/student-answers/${data.questionId}/${data.studentId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ content: data.content }),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || "Erreur lors de la sauvegarde")
      }

      return await response.json()
    } finally {
      setLoading(false)
    }
  }

  const getAnswers = async (studentId: string) => {
    try {
      const response = await fetch(`/api/student-answers?studentId=${studentId}`)
      if (!response.ok) {
        throw new Error("Erreur lors du chargement des réponses")
      }
      return await response.json()
    } catch (error) {
      console.error("Error fetching answers:", error)
      return []
    }
  }

  return {
    saveAnswer,
    getAnswers,
    loading,
  }
}
