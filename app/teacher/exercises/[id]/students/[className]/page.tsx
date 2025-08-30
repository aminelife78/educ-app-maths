"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Users, FileText, Home } from "lucide-react"
import Link from "next/link"

interface Student {
  id: string
  nickname: string
  className: string
  connectedAt: string
  lastActiveAt: string
  answers: Array<{
    id: string
    content: string
    questionId: string
    createdAt: string
  }>
}

interface Question {
  id: string
  content: string
  order: number
}

export default function StudentsPage({ params }: { params: Promise<{ id: string; className: string }> }) {
  const [students, setStudents] = useState<Student[]>([])
  const [questions, setQuestions] = useState<Question[]>([])
  const [loading, setLoading] = useState(true)
  const [exerciseId, setExerciseId] = useState("")
  const [className, setClassName] = useState("")

  useEffect(() => {
    const loadParams = async () => {
      const resolvedParams = await params
      setExerciseId(resolvedParams.id)
      setClassName(decodeURIComponent(resolvedParams.className))
      fetchStudents(resolvedParams.id, resolvedParams.className)
    }
    loadParams()
  }, [params])

  const fetchStudents = async (id: string, classNameParam: string) => {
    try {
      const response = await fetch(`/api/exercises/${id}/students/${classNameParam}`)
      if (response.ok) {
        const data = await response.json()
        setStudents(data.students)
        setQuestions(data.questions)
      }
    } catch (error) {
      console.error("Erreur lors du chargement des élèves:", error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement des élèves...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center gap-4">
              <Link href={`/teacher/exercises/${exerciseId}`}>
                <Button variant="outline" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Retour
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Élèves connectés</h1>
                <Badge variant="secondary">{className}</Badge>
              </div>
            </div>
            <Link href="/">
              <Button variant="outline" size="sm">
                <Home className="w-4 h-4 mr-2" />
                Accueil
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {students.length === 0 ? (
          <Card>
            <CardContent className="text-center py-12">
              <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Aucun élève connecté</h3>
              <p className="text-gray-600">Aucun élève de la classe {className} ne s'est encore connecté</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-gray-600" />
                <span className="text-lg font-medium">
                  {students.length} élève{students.length > 1 ? "s" : ""}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-gray-600" />
                <span className="text-lg font-medium">
                  {questions.length} question{questions.length > 1 ? "s" : ""}
                </span>
              </div>
            </div>

            <div className="grid gap-6">
              {students.map((student) => (
                <Card key={student.id}>
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <CardTitle>{student.nickname}</CardTitle>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">
                          {student.answers.length}/{questions.length} réponses
                        </Badge>
                        <Badge variant="secondary">
                          Connecté le {new Date(student.connectedAt).toLocaleDateString()}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {questions
                        .sort((a, b) => a.order - b.order)
                        .map((question, index) => {
                          const answer = student.answers.find((a) => a.questionId === question.id)
                          return (
                            <div key={question.id} className="border rounded-lg p-4">
                              <div className="flex justify-between items-center mb-2">
                                <h4 className="font-medium">Question {index + 1}</h4>
                                {answer ? (
                                  <Badge variant="default" className="bg-green-600">
                                    Répondu
                                  </Badge>
                                ) : (
                                  <Badge variant="outline">Non répondu</Badge>
                                )}
                              </div>
                              <div
                                className="text-sm text-gray-600 mb-3"
                                dangerouslySetInnerHTML={{ __html: question.content }}
                              />
                              {answer ? (
                                <div className="bg-gray-50 p-3 rounded">
                                  <p className="text-sm font-medium text-gray-700 mb-1">Réponse de l'élève :</p>
                                  <div className="text-sm" dangerouslySetInnerHTML={{ __html: answer.content }} />
                                  <p className="text-xs text-gray-500 mt-2">
                                    Répondu le {new Date(answer.createdAt).toLocaleString()}
                                  </p>
                                </div>
                              ) : (
                                <p className="text-sm text-gray-500 italic">Aucune réponse</p>
                              )}
                            </div>
                          )
                        })}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
