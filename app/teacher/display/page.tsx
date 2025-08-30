
"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { ArrowLeft, Search, Filter, Eye, EyeOff, Home, Users, UserCheck, Maximize, Minimize } from "lucide-react"
import Link from "next/link"
import { Sidebar } from "@/components/teacher/sidebar"

// 🔹 Ajout KaTeX
import renderMathInElement from "katex/contrib/auto-render"
import "katex/dist/katex.min.css"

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

export default function DisplayPage() {
  const [activeTab, setActiveTab] = useState("display")
  const [exercises, setExercises] = useState<Exercise[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterLevel, setFilterLevel] = useState("")
  const [filterClass, setFilterClass] = useState("")
  const [filterChapter, setFilterChapter] = useState("")
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null)
  const [showTeacherAnswers, setShowTeacherAnswers] = useState<{ [questionId: string]: boolean }>({})
  const [showStudentAnswers, setShowStudentAnswers] = useState<{ [questionId: string]: boolean }>({})
  const [updatingVisibility, setUpdatingVisibility] = useState<{ [questionId: string]: boolean }>({})
  const [isFullscreen, setIsFullscreen] = useState(false)

  // 🔹 Définir fetchExercises avant useEffect
  const fetchExercises = async () => {
    try {
      const response = await fetch("/api/exercises")
      if (response.ok) {
        const data = await response.json()
        setExercises(Array.isArray(data) ? data : [])
      }
    } catch (error) {
      console.error("Erreur lors du chargement des exercices:", error)
    } finally {
      setLoading(false)
    }
  }

  // 🔹 Charger les exercices au montage
  useEffect(() => {
    fetchExercises()
  }, [])

  // 🔹 Appliquer KaTeX sur tous les contenus après chaque rendu
  useEffect(() => {
    const els = document.querySelectorAll(".content-display")
    els.forEach((el) => {
      renderMathInElement(el as HTMLElement, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "\\[", right: "\\]", display: true },
          { left: "\\(", right: "\\)", display: false },
        ],
        throwOnError: false,
      })
    })
  }, [selectedExercise, showTeacherAnswers, showStudentAnswers])

  const toggleTeacherAnswer = (questionId: string) => {
    setShowTeacherAnswers((prev) => ({
      ...prev,
      [questionId]: !prev[questionId],
    }))
  }

  const toggleStudentAnswer = (questionId: string) => {
    setShowStudentAnswers((prev) => ({
      ...prev,
      [questionId]: !prev[questionId],
    }))
  }

  const toggleStudentVisibility = async (questionId: string) => {
    if (!selectedExercise) return
    setUpdatingVisibility((prev) => ({ ...prev, [questionId]: true }))
    try {
      const currentQuestion = selectedExercise.questions.find((q) => q.id === questionId)
      if (!currentQuestion) return
      const newVisibility = !currentQuestion.showAnswer
      const response = await fetch(`/api/exercises/${selectedExercise.id}/questions/${questionId}/visibility`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ showAnswer: newVisibility }),
      })
      if (response.ok) {
        const result = await response.json()
        console.log("✅ Visibilité mise à jour:", result.message)
        setSelectedExercise((prev) =>
          prev
            ? {
                ...prev,
                questions: prev.questions.map((q) => (q.id === questionId ? { ...q, showAnswer: newVisibility } : q)),
              }
            : prev,
        )
        setExercises((prev) =>
          prev.map((ex) =>
            ex.id === selectedExercise.id
              ? {
                  ...ex,
                  questions: ex.questions.map((q) =>
                    q.id === questionId ? { ...q, showAnswer: newVisibility } : q,
                  ),
                }
              : ex,
          ),
        )
      } else {
        alert("Erreur lors de la mise à jour de la visibilité")
      }
    } catch (error) {
      console.error("❌ Erreur de connexion:", error)
      alert("Erreur de connexion")
    } finally {
      setUpdatingVisibility((prev) => ({ ...prev, [questionId]: false }))
    }
  }

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen)
  }

  const filteredExercises = exercises.filter((exercise) => {
    const matchesSearch =
      exercise.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exercise.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exercise.chapter.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesLevel = filterLevel === "" || exercise.level === filterLevel
    const matchesClass = filterClass === "" || exercise.className === filterClass
    const matchesChapter = filterChapter === "" || exercise.chapter === filterChapter
    return matchesSearch && matchesLevel && matchesClass && matchesChapter
  })

    const groupedExercises = filteredExercises.reduce(
    (acc, exercise) => {
      const key = `${exercise.level}-${exercise.className}-${exercise.chapter}`
      if (!acc[key]) {
        acc[key] = {
          level: exercise.level,
          className: exercise.className,
          chapter: exercise.chapter,
          exercises: [],
        }
      }
      acc[key].exercises.push(exercise)
      return acc
    },
    {} as Record<string, { level: string; className: string; chapter: string; exercises: Exercise[] }>,
  )

  const uniqueLevels = Array.from(new Set(exercises.map((ex) => ex.level)))
  const uniqueClasses = Array.from(new Set(exercises.map((ex) => ex.className)))
  const uniqueChapters = Array.from(new Set(exercises.map((ex) => ex.chapter)))

  if (selectedExercise) {
    const ExerciseContent = () => (
      <div className="space-y-8">
        {/* Situation professionnelle */}
        {selectedExercise.professionalSituation && (
          <Card>
            <CardHeader>
              <CardTitle className="text-xl text-purple-700">Situation Professionnelle</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="table-wrapper">
                <div
                  className="prose max-w-none  p-4 bg-purple-50 rounded-lg border-l-4 border-purple-500 content-display dark:bg-slate-900 dark:text-emerald-50 dark:border-teal-100"
                  dangerouslySetInnerHTML={{ __html: selectedExercise.professionalSituation }}
                />
                
              </div>
            </CardContent>
          </Card>
        )}

        {/* Questions */}
        <div className="space-y-6">
          {selectedExercise.questions
            .sort((a, b) => a.order - b.order)
            .map((question, index) => (
              <Card key={question.id} className="border-l-4 border-l-blue-500">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>Question {index + 1}</span>
                    <div className="flex items-center gap-2">
                      {/* Bouton pour contrôler la visibilité pour les élèves */}
                      <Button
                        variant={question.showAnswer ? "default" : "outline"}
                        size="sm"
                        onClick={() => toggleStudentVisibility(question.id)}
                        disabled={updatingVisibility[question.id]}
                        className={
                          question.showAnswer
                            ? "bg-blue-600 hover:bg-blue-700 text-white"
                            : "text-blue-600 hover:text-blue-700 border-blue-600"
                        }
                      >
                        {updatingVisibility[question.id] ? (
                          <>
                            <div className="w-4 h-4 mr-2 animate-spin rounded-full border-2 border-current border-t-transparent" />
                            Mise à jour...
                          </>
                        ) : question.showAnswer ? (
                          <>
                            <Users className="w-4 h-4 mr-2" />
                            Visible élèves
                          </>
                        ) : (
                          <>
                            <UserCheck className="w-4 h-4 mr-2" />
                            Masqué élèves
                          </>
                        )}
                      </Button>

                      {/* Bouton pour voir la réponse (enseignant) */}
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => toggleTeacherAnswer(question.id)}
                        className="text-red-600 hover:text-red-700 border-red-600"
                      >
                        {showTeacherAnswers[question.id] ? (
                          <>
                            <EyeOff className="w-4 h-4 mr-2" />
                            Masquer (Prof)
                          </>
                        ) : (
                          <>
                            <Eye className="w-4 h-4 mr-2" />
                            Voir (Prof)
                          </>
                        )}
                      </Button>

                      {/* Bouton pour voir ce que voient les élèves */}
                      {question.showAnswer && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => toggleStudentAnswer(question.id)}
                          className="text-green-600 hover:text-green-700 border-green-600"
                        >
                          {showStudentAnswers[question.id] ? (
                            <>
                              <EyeOff className="w-4 h-4 mr-2" />
                              Masquer (Vue élève)
                            </>
                          ) : (
                            <>
                              <Eye className="w-4 h-4 mr-2" />
                              Voir (Vue élève)
                            </>
                          )}
                        </Button>
                      )}
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Énoncé */}
                  <div className="table-wrapper">
                    <div
                      className="prose max-w-none mb-4  content-display"
                      dangerouslySetInnerHTML={{ __html: question.content }}
                    />
                  </div>

                  {/* Statut de visibilité */}
                  <div className="flex items-center gap-2">
                    <Badge
                      variant={question.showAnswer ? "default" : "secondary"}
                      className={
                        question.showAnswer
                          ? "bg-blue-100 text-blue-800 border-blue-200"
                          : "bg-gray-100 text-gray-800 border-gray-200"
                      }
                    >
                      {question.showAnswer
                        ? "✅ Réponse visible pour les élèves"
                        : "❌ Réponse masquée pour les élèves"}
                    </Badge>
                  </div>

                  {/* Réponse enseignant */}
                  {showTeacherAnswers[question.id] && (
                    <div className="p-6 bg-red-50 border border-red-200 rounded-lg">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                          <span className="text-white text-sm font-bold">P</span>
                        </div>
                        <p className="text-xl font-semibold text-red-800">Réponse Enseignant</p>
                      </div>
                      <div className="table-wrapper">
                        <div
                          className="prose max-w-none text-red-600 font-bold  content-display"
                          dangerouslySetInnerHTML={{ __html: question.expectedAnswer }}
                        />
                      </div>
                    </div>
                  )}

                  {/* Réponse élève */}
                  {question.showAnswer && showStudentAnswers[question.id] && (
                    <div className="p-6 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                          <span className="text-white text-sm font-bold">É</span>
                        </div>
                        <p className="text-lg font-semibold text-green-800">Ce que voient les Élèves</p>
                      </div>
                      <div className="table-wrapper">
                        <div
                          className="prose max-w-none text-green-700 content-display"
                          dangerouslySetInnerHTML={{ __html: question.expectedAnswer }}
                        />
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
        </div>
      </div>
    )

    if (isFullscreen) {
      return (
        <div className="fixed inset-0 z-50 bg-white overflow-auto">
          <div className="min-h-full">
            <div className="sticky top-0 z-10 bg-white border-b shadow-sm">
              <div className="px-6 py-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900">{selectedExercise.title}</h1>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge variant="secondary" className="text-lg px-3 py-1">
                        {selectedExercise.level.charAt(0).toUpperCase() + selectedExercise.level.slice(1)}
                      </Badge>
                      <Badge variant="outline" className="text-lg px-3 py-1">
                        {selectedExercise.className}
                      </Badge>
                      <Badge variant="outline" className="text-lg px-3 py-1">
                        {selectedExercise.chapter}
                      </Badge>
                      <Badge variant="outline" className="text-lg px-3 py-1">
                        Code: {selectedExercise.code}
                      </Badge>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" onClick={toggleFullscreen}>
                      <Minimize className="w-4 h-4 mr-2" />
                      Quitter plein écran
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => setSelectedExercise(null)}>
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Retour à la liste
                    </Button>
                  </div>
                </div>
              </div>
            </div>
            <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <ExerciseContent />
            </div>
          </div>
        </div>
      )
    }

    return (
      <div className="min-h-screen bg-gray-50 flex">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

        <div className="flex-1 ml-64">
          <header className="bg-white shadow-sm border-b sticky top-0 z-10">
            <div className="px-6 py-4">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <Button variant="outline" size="sm" onClick={() => setSelectedExercise(null)}>
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Retour à la liste
                  </Button>
                  <div>
                    <h1 className="text-2xl font-bold text-gray-900">{selectedExercise.title}</h1>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="secondary">
                        {selectedExercise.level.charAt(0).toUpperCase() + selectedExercise.level.slice(1)}
                      </Badge>
                      <Badge variant="outline">{selectedExercise.className}</Badge>
                      <Badge variant="outline">{selectedExercise.chapter}</Badge>
                      <Badge variant="outline">Code: {selectedExercise.code}</Badge>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" onClick={toggleFullscreen}>
                    <Maximize className="w-4 h-4 mr-2" />
                    Plein écran
                  </Button>
                  <Link href="/">
                    <Button variant="outline" size="sm">
                      <Home className="w-4 h-4 mr-2" />
                      Accueil
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </header>

          <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <ExerciseContent />
          </main>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <div className="flex-1 ml-64">
        <header className="bg-white shadow-sm border-b">
          <div className="px-6 py-4">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Affichage des Exercices</h1>
                <p className="text-gray-600 mt-1">Consultez vos exercices organisés par niveau, classe et chapitre</p>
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

        <main className="p-6">
          {/* Filtres et recherche */}
          <Card className="mb-6">
            <CardContent className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <Input
                    placeholder="Rechercher..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <div className="relative">
                  <Filter className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <select
                    value={filterLevel}
                    onChange={(e) => setFilterLevel(e.target.value)}
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-full"
                    aria-label="Filtrer par niveau"
                  >
                    <option value="">Tous les niveaux</option>
                    {uniqueLevels.map((level) => (
                      <option key={level} value={level}>
                        {level.charAt(0).toUpperCase() + level.slice(1)}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <select
                    value={filterClass}
                    onChange={(e) => setFilterClass(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-full"
                    aria-label="Filtrer par classe"
                  >
                    <option value="">Toutes les classes</option>
                    {uniqueClasses.map((className) => (
                      <option key={className} value={className}>
                        {className}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <select
                    value={filterChapter}
                    onChange={(e) => setFilterChapter(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-full"
                    aria-label="Filtrer par chapitre"
                  >
                    <option value="">Tous les chapitres</option>
                    {uniqueChapters.map((chapter) => (
                      <option key={chapter} value={chapter}>
                        {chapter}
                      </option>
                    ))}
                  </select>
                </div>
                <Button
                  onClick={() => {
                    setSearchTerm("")
                    setFilterLevel("")
                    setFilterClass("")
                    setFilterChapter("")
                  }}
                  variant="outline"
                  size="sm"
                >
                  Réinitialiser
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Liste groupée des exercices */}
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
          ) : Object.keys(groupedExercises).length === 0 ? (
            <Card>
              <CardContent className="text-center py-12">
                <p className="text-gray-600">Aucun exercice trouvé avec ces critères</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-6">
              {Object.values(groupedExercises).map((group) => (
                <Card key={`${group.level}-${group.className}-${group.chapter}`}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Badge variant="secondary">{group.level.charAt(0).toUpperCase() + group.level.slice(1)}</Badge>
                      <Badge variant="outline">{group.className}</Badge>
                      <Badge variant="outline">{group.chapter}</Badge>
                      <span className="text-sm text-gray-600">
                        ({group.exercises.length} exercice{group.exercises.length > 1 ? "s" : ""})
                      </span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                      {group.exercises.map((exercise) => (
                        <Card
                          key={exercise.id}
                          className="hover:shadow-md transition-shadow cursor-pointer"
                          onClick={() => setSelectedExercise(exercise)}
                        >
                          <CardContent className="p-4">
                            <h3 className="font-medium mb-2 line-clamp-2">{exercise.title}</h3>
                            <div className="flex items-center justify-between text-sm text-gray-600">
                              <span>Code: {exercise.code}</span>
                              <span>
                                {exercise.questions.length} question{exercise.questions.length > 1 ? "s" : ""}
                              </span>
                            </div>
                            <p className="text-xs text-gray-500 mt-2">
                              Créé le {new Date(exercise.createdAt).toLocaleDateString("fr-FR")}
                            </p>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  )
}





// "use client"

// import { useState, useEffect } from "react"
// import { Button } from "@/components/ui/button"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { Badge } from "@/components/ui/badge"
// import { Input } from "@/components/ui/input"
// import { ArrowLeft, Search, Filter, Eye, EyeOff, Home, Users, UserCheck, Maximize, Minimize } from "lucide-react"
// import Link from "next/link"
// import { Sidebar } from "@/components/teacher/sidebar"
// import renderMathInElement from "katex/contrib/auto-render"
// import "katex/dist/katex.min.css"


// interface Exercise {
//   id: string
//   title: string
//   className: string
//   level: string
//   chapter: string
//   code: string
//   professionalSituation: string
//   questions: Array<{
//     id: string
//     content: string
//     expectedAnswer: string
//     showAnswer: boolean
//     order: number
//   }>
//   createdAt: string
// }



// export default function DisplayPage() {
//   const [activeTab, setActiveTab] = useState("display")
//   const [exercises, setExercises] = useState<Exercise[]>([])
//   const [loading, setLoading] = useState(true)
//   const [searchTerm, setSearchTerm] = useState("")
//   const [filterLevel, setFilterLevel] = useState("")
//   const [filterClass, setFilterClass] = useState("")
//   const [filterChapter, setFilterChapter] = useState("")
//   const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null)
//   const [showTeacherAnswers, setShowTeacherAnswers] = useState<{ [questionId: string]: boolean }>({})
//   const [showStudentAnswers, setShowStudentAnswers] = useState<{ [questionId: string]: boolean }>({})
//   const [updatingVisibility, setUpdatingVisibility] = useState<{ [questionId: string]: boolean }>({})
//   const [isFullscreen, setIsFullscreen] = useState(false)

//   useEffect(() => {
//   const els = document.querySelectorAll(".content-display")
//   els.forEach((el) => {
//     renderMathInElement(el as HTMLElement, {
//       delimiters: [
//         { left: "$$", right: "$$", display: true },
//         { left: "\\[", right: "\\]", display: true },
//         { left: "\\(", right: "\\)", display: false },
//       ],
//       throwOnError: false,
//     })
//   })
// }, [selectedExercise, showTeacherAnswers, showStudentAnswers])


//   useEffect(() => {
//     fetchExercises()
//   }, [])

//   const fetchExercises = async () => {
//     try {
//       const response = await fetch("/api/exercises")
//       if (response.ok) {
//         const data = await response.json()
//         setExercises(Array.isArray(data) ? data : [])
//       }
//     } catch (error) {
//       console.error("Erreur lors du chargement des exercices:", error)
//     } finally {
//       setLoading(false)
//     }
//   }

//   const toggleTeacherAnswer = (questionId: string) => {
//     setShowTeacherAnswers((prev) => ({
//       ...prev,
//       [questionId]: !prev[questionId],
//     }))
//   }

//   const toggleStudentAnswer = (questionId: string) => {
//     setShowStudentAnswers((prev) => ({
//       ...prev,
//       [questionId]: !prev[questionId],
//     }))
//   }

//   const toggleStudentVisibility = async (questionId: string) => {
//     if (!selectedExercise) return

//     setUpdatingVisibility((prev) => ({ ...prev, [questionId]: true }))

//     try {
//       const currentQuestion = selectedExercise.questions.find((q) => q.id === questionId)
//       if (!currentQuestion) return

//       const newVisibility = !currentQuestion.showAnswer

//       const response = await fetch(`/api/exercises/${selectedExercise.id}/questions/${questionId}/visibility`, {
//         method: "PATCH",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({ showAnswer: newVisibility }),
//       })

//       if (response.ok) {
//         const result = await response.json()
//         console.log("✅ Visibilité mise à jour:", result.message)

//         // Mettre à jour l'exercice sélectionné
//         setSelectedExercise((prev) => {
//           if (!prev) return prev
//           return {
//             ...prev,
//             questions: prev.questions.map((q) => (q.id === questionId ? { ...q, showAnswer: newVisibility } : q)),
//           }
//         })

//         // Mettre à jour la liste des exercices
//         setExercises((prev) =>
//           prev.map((ex) =>
//             ex.id === selectedExercise.id
//               ? {
//                   ...ex,
//                   questions: ex.questions.map((q) => (q.id === questionId ? { ...q, showAnswer: newVisibility } : q)),
//                 }
//               : ex,
//           ),
//         )

//         // Afficher un message de confirmation
//         const message = newVisibility ? "Réponse affichée pour les élèves" : "Réponse masquée pour les élèves"
//         console.log("📢", message)
//       } else {
//         console.error("❌ Erreur lors de la mise à jour de la visibilité")
//         alert("Erreur lors de la mise à jour de la visibilité")
//       }
//     } catch (error) {
//       console.error("❌ Erreur de connexion:", error)
//       alert("Erreur de connexion")
//     } finally {
//       setUpdatingVisibility((prev) => ({ ...prev, [questionId]: false }))
//     }
//   }

//   const toggleFullscreen = () => {
//     setIsFullscreen(!isFullscreen)
//   }

//   const filteredExercises = exercises.filter((exercise) => {
//     const matchesSearch =
//       exercise.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       exercise.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       exercise.chapter.toLowerCase().includes(searchTerm.toLowerCase())
//     const matchesLevel = filterLevel === "" || exercise.level === filterLevel
//     const matchesClass = filterClass === "" || exercise.className === filterClass
//     const matchesChapter = filterChapter === "" || exercise.chapter === filterChapter
//     return matchesSearch && matchesLevel && matchesClass && matchesChapter
//   })

//   // Grouper par niveau, classe et chapitre
//   const groupedExercises = filteredExercises.reduce(
//     (acc, exercise) => {
//       const key = `${exercise.level}-${exercise.className}-${exercise.chapter}`
//       if (!acc[key]) {
//         acc[key] = {
//           level: exercise.level,
//           className: exercise.className,
//           chapter: exercise.chapter,
//           exercises: [],
//         }
//       }
//       acc[key].exercises.push(exercise)
//       return acc
//     },
//     {} as Record<string, { level: string; className: string; chapter: string; exercises: Exercise[] }>,
//   )

//   const uniqueLevels = Array.from(new Set(exercises.map((ex) => ex.level)))
//   const uniqueClasses = Array.from(new Set(exercises.map((ex) => ex.className)))
//   const uniqueChapters = Array.from(new Set(exercises.map((ex) => ex.chapter)))

//   if (selectedExercise) {
//     const ExerciseContent = () => (
//       <div className="space-y-8">
//         {/* Situation professionnelle */}
//         {selectedExercise.professionalSituation && (
//           <Card>
//             <CardHeader>
//               <CardTitle className="text-xl text-purple-700">Situation Professionnelle</CardTitle>
//             </CardHeader>
//             <CardContent>
//               <div className="table-wrapper">
//                 <div
//                   className="prose max-w-none  p-4 bg-purple-50 rounded-lg border-l-4 border-purple-500 content-display dark:bg-slate-900 dark:text-emerald-50 dark:border-teal-100"
//                   dangerouslySetInnerHTML={{ __html: selectedExercise.professionalSituation }}
//                 />
                
//               </div>
//             </CardContent>
//           </Card>
//         )}

//         {/* Questions */}
//         <div className="space-y-6">
//           {selectedExercise.questions
//             .sort((a, b) => a.order - b.order)
//             .map((question, index) => (
//               <Card key={question.id} className="border-l-4 border-l-blue-500">
//                 <CardHeader>
//                   <CardTitle className="flex items-center justify-between">
//                     <span>Question {index + 1}</span>
//                     <div className="flex items-center gap-2">
//                       {/* Bouton pour contrôler la visibilité pour les élèves */}
//                       <Button
//                         variant={question.showAnswer ? "default" : "outline"}
//                         size="sm"
//                         onClick={() => toggleStudentVisibility(question.id)}
//                         disabled={updatingVisibility[question.id]}
//                         className={
//                           question.showAnswer
//                             ? "bg-blue-600 hover:bg-blue-700 text-white"
//                             : "text-blue-600 hover:text-blue-700 border-blue-600"
//                         }
//                       >
//                         {updatingVisibility[question.id] ? (
//                           <>
//                             <div className="w-4 h-4 mr-2 animate-spin rounded-full border-2 border-current border-t-transparent" />
//                             Mise à jour...
//                           </>
//                         ) : question.showAnswer ? (
//                           <>
//                             <Users className="w-4 h-4 mr-2" />
//                             Visible élèves
//                           </>
//                         ) : (
//                           <>
//                             <UserCheck className="w-4 h-4 mr-2" />
//                             Masqué élèves
//                           </>
//                         )}
//                       </Button>

//                       {/* Bouton pour voir la réponse (enseignant) */}
//                       <Button
//                         variant="outline"
//                         size="sm"
//                         onClick={() => toggleTeacherAnswer(question.id)}
//                         className="text-red-600 hover:text-red-700 border-red-600"
//                       >
//                         {showTeacherAnswers[question.id] ? (
//                           <>
//                             <EyeOff className="w-4 h-4 mr-2" />
//                             Masquer (Prof)
//                           </>
//                         ) : (
//                           <>
//                             <Eye className="w-4 h-4 mr-2" />
//                             Voir (Prof)
//                           </>
//                         )}
//                       </Button>

//                       {/* Bouton pour voir ce que voient les élèves */}
//                       {question.showAnswer && (
//                         <Button
//                           variant="outline"
//                           size="sm"
//                           onClick={() => toggleStudentAnswer(question.id)}
//                           className="text-green-600 hover:text-green-700 border-green-600"
//                         >
//                           {showStudentAnswers[question.id] ? (
//                             <>
//                               <EyeOff className="w-4 h-4 mr-2" />
//                               Masquer (Vue élève)
//                             </>
//                           ) : (
//                             <>
//                               <Eye className="w-4 h-4 mr-2" />
//                               Voir (Vue élève)
//                             </>
//                           )}
//                         </Button>
//                       )}
//                     </div>
//                   </CardTitle>
//                 </CardHeader>
//                 <CardContent className="space-y-6">
//                   {/* Énoncé */}
//                   <div className="table-wrapper">
//                     <div
//                       className="prose max-w-none mb-4  content-display"
//                       dangerouslySetInnerHTML={{ __html: question.content }}
//                     />
//                   </div>

//                   {/* Statut de visibilité */}
//                   <div className="flex items-center gap-2">
//                     <Badge
//                       variant={question.showAnswer ? "default" : "secondary"}
//                       className={
//                         question.showAnswer
//                           ? "bg-blue-100 text-blue-800 border-blue-200"
//                           : "bg-gray-100 text-gray-800 border-gray-200"
//                       }
//                     >
//                       {question.showAnswer
//                         ? "✅ Réponse visible pour les élèves"
//                         : "❌ Réponse masquée pour les élèves"}
//                     </Badge>
//                   </div>

//                   {/* Réponse enseignant */}
//                   {showTeacherAnswers[question.id] && (
//                     <div className="p-6 bg-red-50 border border-red-200 rounded-lg">
//                       <div className="flex items-center gap-2 mb-3">
//                         <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
//                           <span className="text-white text-sm font-bold">P</span>
//                         </div>
//                         <p className="text-xl font-semibold text-red-800">Réponse Enseignant</p>
//                       </div>
//                       <div className="table-wrapper">
//                         <div
//                           className="prose max-w-none text-red-600 font-bold  content-display"
//                           dangerouslySetInnerHTML={{ __html: question.expectedAnswer }}
//                         />
//                       </div>
//                     </div>
//                   )}

//                   {/* Réponse élève */}
//                   {question.showAnswer && showStudentAnswers[question.id] && (
//                     <div className="p-6 bg-green-50 border border-green-200 rounded-lg">
//                       <div className="flex items-center gap-2 mb-3">
//                         <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
//                           <span className="text-white text-sm font-bold">É</span>
//                         </div>
//                         <p className="text-lg font-semibold text-green-800">Ce que voient les Élèves</p>
//                       </div>
//                       <div className="table-wrapper">
//                         <div
//                           className="prose max-w-none text-green-700 content-display"
//                           dangerouslySetInnerHTML={{ __html: question.expectedAnswer }}
//                         />
//                       </div>
//                     </div>
//                   )}
//                 </CardContent>
//               </Card>
//             ))}
//         </div>
//       </div>
//     )

//     if (isFullscreen) {
//       return (
//         <div className="fixed inset-0 z-50 bg-white overflow-auto">
//           <div className="min-h-full">
//             <div className="sticky top-0 z-10 bg-white border-b shadow-sm">
//               <div className="px-6 py-4">
//                 <div className="flex justify-between items-center">
//                   <div>
//                     <h1 className="text-3xl font-bold text-gray-900">{selectedExercise.title}</h1>
//                     <div className="flex items-center gap-2 mt-2">
//                       <Badge variant="secondary" className="text-lg px-3 py-1">
//                         {selectedExercise.level.charAt(0).toUpperCase() + selectedExercise.level.slice(1)}
//                       </Badge>
//                       <Badge variant="outline" className="text-lg px-3 py-1">
//                         {selectedExercise.className}
//                       </Badge>
//                       <Badge variant="outline" className="text-lg px-3 py-1">
//                         {selectedExercise.chapter}
//                       </Badge>
//                       <Badge variant="outline" className="text-lg px-3 py-1">
//                         Code: {selectedExercise.code}
//                       </Badge>
//                     </div>
//                   </div>
//                   <div className="flex items-center gap-2">
//                     <Button variant="outline" size="sm" onClick={toggleFullscreen}>
//                       <Minimize className="w-4 h-4 mr-2" />
//                       Quitter plein écran
//                     </Button>
//                     <Button variant="outline" size="sm" onClick={() => setSelectedExercise(null)}>
//                       <ArrowLeft className="w-4 h-4 mr-2" />
//                       Retour à la liste
//                     </Button>
//                   </div>
//                 </div>
//               </div>
//             </div>
//             <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
//               <ExerciseContent />
//             </div>
//           </div>
//         </div>
//       )
//     }

//     return (
//       <div className="min-h-screen bg-gray-50 flex">
//         <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

//         <div className="flex-1 ml-64">
//           <header className="bg-white shadow-sm border-b sticky top-0 z-10">
//             <div className="px-6 py-4">
//               <div className="flex justify-between items-center">
//                 <div className="flex items-center gap-4">
//                   <Button variant="outline" size="sm" onClick={() => setSelectedExercise(null)}>
//                     <ArrowLeft className="w-4 h-4 mr-2" />
//                     Retour à la liste
//                   </Button>
//                   <div>
//                     <h1 className="text-2xl font-bold text-gray-900">{selectedExercise.title}</h1>
//                     <div className="flex items-center gap-2 mt-1">
//                       <Badge variant="secondary">
//                         {selectedExercise.level.charAt(0).toUpperCase() + selectedExercise.level.slice(1)}
//                       </Badge>
//                       <Badge variant="outline">{selectedExercise.className}</Badge>
//                       <Badge variant="outline">{selectedExercise.chapter}</Badge>
//                       <Badge variant="outline">Code: {selectedExercise.code}</Badge>
//                     </div>
//                   </div>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <Button variant="outline" size="sm" onClick={toggleFullscreen}>
//                     <Maximize className="w-4 h-4 mr-2" />
//                     Plein écran
//                   </Button>
//                   <Link href="/">
//                     <Button variant="outline" size="sm">
//                       <Home className="w-4 h-4 mr-2" />
//                       Accueil
//                     </Button>
//                   </Link>
//                 </div>
//               </div>
//             </div>
//           </header>

//           <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//             <ExerciseContent />
//           </main>
//         </div>
//       </div>
//     )
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 flex">
//       <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

//       <div className="flex-1 ml-64">
//         <header className="bg-white shadow-sm border-b">
//           <div className="px-6 py-4">
//             <div className="flex justify-between items-center">
//               <div>
//                 <h1 className="text-2xl font-bold text-gray-900">Affichage des Exercices</h1>
//                 <p className="text-gray-600 mt-1">Consultez vos exercices organisés par niveau, classe et chapitre</p>
//               </div>
//               <Link href="/">
//                 <Button variant="outline" size="sm">
//                   <Home className="w-4 h-4 mr-2" />
//                   Accueil
//                 </Button>
//               </Link>
//             </div>
//           </div>
//         </header>

//         <main className="p-6">
//           {/* Filtres et recherche */}
//           <Card className="mb-6">
//             <CardContent className="p-4">
//               <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
//                 <div className="relative">
//                   <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
//                   <Input
//                     placeholder="Rechercher..."
//                     value={searchTerm}
//                     onChange={(e) => setSearchTerm(e.target.value)}
//                     className="pl-10"
//                   />
//                 </div>
//                 <div className="relative">
//                   <Filter className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
//                   <select
//                     value={filterLevel}
//                     onChange={(e) => setFilterLevel(e.target.value)}
//                     className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-full"
//                     aria-label="Filtrer par niveau"
//                   >
//                     <option value="">Tous les niveaux</option>
//                     {uniqueLevels.map((level) => (
//                       <option key={level} value={level}>
//                         {level.charAt(0).toUpperCase() + level.slice(1)}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//                 <div>
//                   <select
//                     value={filterClass}
//                     onChange={(e) => setFilterClass(e.target.value)}
//                     className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-full"
//                     aria-label="Filtrer par classe"
//                   >
//                     <option value="">Toutes les classes</option>
//                     {uniqueClasses.map((className) => (
//                       <option key={className} value={className}>
//                         {className}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//                 <div>
//                   <select
//                     value={filterChapter}
//                     onChange={(e) => setFilterChapter(e.target.value)}
//                     className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-full"
//                     aria-label="Filtrer par chapitre"
//                   >
//                     <option value="">Tous les chapitres</option>
//                     {uniqueChapters.map((chapter) => (
//                       <option key={chapter} value={chapter}>
//                         {chapter}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//                 <Button
//                   onClick={() => {
//                     setSearchTerm("")
//                     setFilterLevel("")
//                     setFilterClass("")
//                     setFilterChapter("")
//                   }}
//                   variant="outline"
//                   size="sm"
//                 >
//                   Réinitialiser
//                 </Button>
//               </div>
//             </CardContent>
//           </Card>

//           {/* Liste groupée des exercices */}
//           {loading ? (
//             <div className="flex items-center justify-center py-12">
//               <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
//             </div>
//           ) : Object.keys(groupedExercises).length === 0 ? (
//             <Card>
//               <CardContent className="text-center py-12">
//                 <p className="text-gray-600">Aucun exercice trouvé avec ces critères</p>
//               </CardContent>
//             </Card>
//           ) : (
//             <div className="space-y-6">
//               {Object.values(groupedExercises).map((group) => (
//                 <Card key={`${group.level}-${group.className}-${group.chapter}`}>
//                   <CardHeader>
//                     <CardTitle className="flex items-center gap-2">
//                       <Badge variant="secondary">{group.level.charAt(0).toUpperCase() + group.level.slice(1)}</Badge>
//                       <Badge variant="outline">{group.className}</Badge>
//                       <Badge variant="outline">{group.chapter}</Badge>
//                       <span className="text-sm text-gray-600">
//                         ({group.exercises.length} exercice{group.exercises.length > 1 ? "s" : ""})
//                       </span>
//                     </CardTitle>
//                   </CardHeader>
//                   <CardContent>
//                     <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
//                       {group.exercises.map((exercise) => (
//                         <Card
//                           key={exercise.id}
//                           className="hover:shadow-md transition-shadow cursor-pointer"
//                           onClick={() => setSelectedExercise(exercise)}
//                         >
//                           <CardContent className="p-4">
//                             <h3 className="font-medium mb-2 line-clamp-2">{exercise.title}</h3>
//                             <div className="flex items-center justify-between text-sm text-gray-600">
//                               <span>Code: {exercise.code}</span>
//                               <span>
//                                 {exercise.questions.length} question{exercise.questions.length > 1 ? "s" : ""}
//                               </span>
//                             </div>
//                             <p className="text-xs text-gray-500 mt-2">
//                               Créé le {new Date(exercise.createdAt).toLocaleDateString("fr-FR")}
//                             </p>
//                           </CardContent>
//                         </Card>
//                       ))}
//                     </div>
//                   </CardContent>
//                 </Card>
//               ))}
//             </div>
//           )}
//         </main>
//       </div>
//     </div>
//   )
// }