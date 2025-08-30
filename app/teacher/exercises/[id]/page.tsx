"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Edit, Users, FileText, Download, Home } from "lucide-react"
import Link from "next/link"

interface Exercise {
  id: string
  title: string
  className: string
  level: string
  chapter: string
  code: string
  professionalSituation: string
  questions: Array<{
    id: string
    content: string
    expectedAnswer: string
    showAnswer: boolean
    order: number
  }>
  createdAt: string
}

export default function ExerciseDetailPage({ params }: { params: { id: string } }) {
  const [exercise, setExercise] = useState<Exercise | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchExercise()
  }, [params.id])

  const fetchExercise = async () => {
    try {
      const response = await fetch(`/api/exercises/${params.id}`)
      if (response.ok) {
        const data = await response.json()
        setExercise(data)
      }
    } catch (error) {
      console.error("Erreur lors du chargement de l'exercice:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleExportPDF = async () => {
    try {
      const response = await fetch(`/api/exercises/${params.id}/export-pdf`)
      if (response.ok) {
        const blob = await response.blob()
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement("a")
        a.style.display = "none"
        a.href = url
        a.download = `${exercise?.title || "exercice"}.pdf`
        document.body.appendChild(a)
        a.click()
        window.URL.revokeObjectURL(url)
      }
    } catch (error) {
      console.error("Erreur lors de l'export PDF:", error)
      alert("Erreur lors de l'export PDF")
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement de l'exercice...</p>
        </div>
      </div>
    )
  }

  if (!exercise) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card>
          <CardContent className="text-center py-12">
            <h3 className="text-lg font-medium text-gray-900 mb-2">Exercice non trouvé</h3>
            <p className="text-gray-600 mb-4">L'exercice demandé n'existe pas ou a été supprimé</p>
            <Link href="/teacher/exercises">
              <Button>Retour aux exercices</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center gap-4">
              <Link href="/teacher/exercises">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Retour
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{exercise.title}</h1>
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant="secondary">
                    {exercise.level?.charAt(0).toUpperCase() + exercise.level?.slice(1)}
                  </Badge>
                  <Badge variant="outline">{exercise.className}</Badge>
                  <Badge variant="outline">{exercise.chapter}</Badge>
                  <Badge variant="outline">Code: {exercise.code}</Badge>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Link href="/">
                <Button variant="outline" size="sm">
                  <Home className="w-4 h-4 mr-2" />
                  Accueil
                </Button>
              </Link>
              <Button variant="outline" size="sm" onClick={handleExportPDF}>
                <Download className="w-4 h-4 mr-2" />
                Export PDF
              </Button>
              <Link href={`/teacher/exercises/${exercise.id}/edit`}>
                <Button size="sm">
                  <Edit className="w-4 h-4 mr-2" />
                  Modifier
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* Informations générales */}
          <Card>
            <CardHeader>
              <CardTitle>Informations générales</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-sm font-medium text-gray-500">Titre</p>
                  <p className="text-gray-900">{exercise.title}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Niveau</p>
                  <p className="text-gray-900">{exercise.level?.charAt(0).toUpperCase() + exercise.level?.slice(1)}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Classe</p>
                  <p className="text-gray-900">{exercise.className}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Chapitre</p>
                  <p className="text-gray-900">{exercise.chapter}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Code de partage</p>
                  <p className="text-gray-900 font-mono">{exercise.code}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Date de création</p>
                  <p className="text-gray-900">{new Date(exercise.createdAt).toLocaleDateString()}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <FileText className="w-4 h-4" />
                  {exercise.questions.length} question{exercise.questions.length > 1 ? "s" : ""}
                </div>
                <div className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  <Link href={`/teacher/exercises/${exercise.id}/students-summary`} className="hover:underline">
                    Voir les élèves connectés
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Situation professionnelle */}
          {exercise.professionalSituation && (
            <Card>
              <CardHeader>
                <CardTitle>Situation professionnelle</CardTitle>
              </CardHeader>
              <CardContent>
                <div
                  className="prose max-w-none"
                  dangerouslySetInnerHTML={{ __html: exercise.professionalSituation }}
                />
              </CardContent>
            </Card>
          )}

          {/* Questions */}
          <Card>
            <CardHeader>
              <CardTitle>Questions ({exercise.questions.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {exercise.questions
                  .sort((a, b) => a.order - b.order)
                  .map((question, index) => (
                    <div key={question.id} className="border rounded-lg p-6">
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="text-lg font-medium">Question {index + 1}</h3>
                        {question.showAnswer && (
                          <Badge variant="outline" className="text-green-600 border-green-600">
                            Réponse visible aux élèves
                          </Badge>
                        )}
                      </div>

                      <div className="space-y-4">
                        <div>
                          <p className="text-sm font-medium text-gray-500 mb-2">Énoncé</p>
                          <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: question.content }} />
                        </div>

                        <div>
                          <p className="text-sm font-medium text-gray-500 mb-2">Réponse attendue</p>
                          <div
                            className="prose max-w-none bg-gray-50 p-4 rounded-lg"
                            dangerouslySetInnerHTML={{ __html: question.expectedAnswer }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
