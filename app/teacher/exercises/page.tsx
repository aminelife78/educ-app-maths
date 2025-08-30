// "use client"

// import { useState, useEffect } from "react"
// import { Button } from "@/components/ui/button"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { Badge } from "@/components/ui/badge"
// import { Input } from "@/components/ui/input"
// import { Plus, Eye, Edit, Trash2, Users, FileText, Search, Filter, Home, AlertCircle, EyeOff } from "lucide-react"
// import Link from "next/link"
// import { Sidebar } from "@/components/teacher/sidebar"

// interface Exercise {
//   id: string
//   title: string
//   className: string
//   level: string
//   chapter: string
//   code: string
//   createdAt: string
//   questions: Array<{
//     id: string
//     content: string
//     expectedAnswer: string
//     showAnswer: boolean
//   }>
//   _count?: {
//     questions: number
//     students: number
//   }
// }

// export default function ExercisesPage() {
//   const [activeTab, setActiveTab] = useState("exercises")
//   const [exercises, setExercises] = useState<Exercise[]>([])
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState("")
//   const [searchTerm, setSearchTerm] = useState("")
//   const [filterLevel, setFilterLevel] = useState("")
//   const [filterClass, setFilterClass] = useState("")
//   const [filterChapter, setFilterChapter] = useState("")
//   const [showAnswers, setShowAnswers] = useState<{ [exerciseId: string]: { [questionId: string]: boolean } }>({})

//   useEffect(() => {
//     fetchExercises()
//   }, [])

//   const fetchExercises = async () => {
//     setLoading(true)
//     setError("")

//     try {
    

//       const response = await fetch("/api/exercises", {
//         method: "GET",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         cache: "no-cache", // Forcer le rechargement
//       })



//       const responseText = await response.text()
      

//       if (response.ok) {
//         let data
//         try {
//           data = JSON.parse(responseText)
//         } catch (parseError) {
        
//           setError("Erreur de format de réponse")
//           return
//         }

    

//         // Vérifier si data est un tableau
//         if (Array.isArray(data)) {
        
//           setExercises(data)
//         } else if (data.exercises && Array.isArray(data.exercises)) {
//           setExercises(data.exercises)
//         } else {
        
//           setExercises([])
//         }
//       } else {
//         let errorMessage = "Erreur lors du chargement des exercices"

//         try {
//           const errorData = JSON.parse(responseText)
//           errorMessage = errorData.error || errorData.details || errorMessage
//         } catch {
//           errorMessage = `Erreur serveur (${response.status})`
//         }

//         setError(errorMessage)
//         setExercises([])
//       }
//     } catch (error) {
//       let errorMessage = "Erreur de connexion"
//       if (error instanceof Error) {
//         errorMessage = error.message
//       }
//       setError(`Erreur de connexion : ${errorMessage}`)
//       setExercises([])
//     } finally {
//       setLoading(false)
//     }
//   }

//   const handleDeleteExercise = async (exerciseId: string) => {
//     if (!confirm("Êtes-vous sûr de vouloir supprimer cet exercice ?")) {
//       return
//     }

//     try {
//       const response = await fetch(`/api/exercises/${exerciseId}`, {
//         method: "DELETE",
//       })

//       if (response.ok) {
//         alert("Exercice supprimé avec succès")
//         fetchExercises() // Recharger la liste
//       } else {
//         const errorText = await response.text()
//         alert("Erreur lors de la suppression")
//       }
//     } catch (error) {
//       alert("Erreur lors de la suppression")
//     }
//   }

//   const toggleAnswerVisibility = (exerciseId: string, questionId: string) => {
//     setShowAnswers((prev) => ({
//       ...prev,
//       [exerciseId]: {
//         ...prev[exerciseId],
//         [questionId]: !prev[exerciseId]?.[questionId],
//       },
//     }))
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

//   const uniqueLevels = Array.from(new Set(exercises.map((ex) => ex.level)))
// const uniqueClasses = Array.from(new Set(exercises.map((ex) => ex.className)))
// const uniqueChapters = Array.from(new Set(exercises.map((ex) => ex.chapter)))


//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex">
//         <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
//         <div className="flex-1 ml-64 flex items-center justify-center">
//           <div className="text-center">
//             <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
//             <p className="text-gray-600">Chargement des exercices...</p>
//           </div>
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
//                 <h1 className="text-2xl font-bold text-gray-900">Mes Exercices</h1>
//                 <p className="text-gray-600 mt-1">Gérez et organisez vos contenus pédagogiques</p>
//               </div>
//               <div className="flex items-center gap-2">
//                 <Link href="/">
//                   <Button variant="outline" size="sm">
//                     <Home className="w-4 h-4 mr-2" />
//                     Accueil
//                   </Button>
//                 </Link>
//                 <Link href="/teacher/create">
//                   <Button className="bg-green-600 hover:bg-green-700">
//                     <Plus className="w-4 h-4 mr-2" />
//                     Nouvel Exercice
//                   </Button>
//                 </Link>
//               </div>
//             </div>
//           </div>
//         </header>

//         <main className="p-6">
//           {/* Message d'erreur */}
//           {error && (
//             <Card className="mb-6 border-red-200 bg-red-50">
//               <CardContent className="p-4">
//                 <div className="flex items-center gap-2 text-red-800">
//                   <AlertCircle className="w-5 h-5" />
//                   <span className="font-medium">Erreur de chargement</span>
//                 </div>
//                 <p className="text-red-700 mt-1">{error}</p>
//                 <Button
//                   onClick={fetchExercises}
//                   variant="outline"
//                   size="sm"
//                   className="mt-3 bg-transparent border-red-300 text-red-700 hover:bg-red-100"
//                 >
//                   Réessayer
//                 </Button>
//               </CardContent>
//             </Card>
//           )}

//           {/* Filtres et recherche */}
//           {!error && (
//             <Card className="mb-6">
//               <CardContent className="p-4">
//                 <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
//                   <div className="relative">
//                     <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
//                     <Input
//                       placeholder="Rechercher..."
//                       value={searchTerm}
//                       onChange={(e) => setSearchTerm(e.target.value)}
//                       className="pl-10"
//                     />
//                   </div>
//                   <div className="relative">
//                     <Filter className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
//                     <select
//                      aria-label="Filtrer par niveau"
//                       value={filterLevel}
//                       onChange={(e) => setFilterLevel(e.target.value)}
//                       className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-full"
//                     >
//                       <option value="">Tous les niveaux</option>
//                       {uniqueLevels.map((level) => (
//                         <option key={level} value={level}>
//                           {level.charAt(0).toUpperCase() + level.slice(1)}
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                   <div>
//                     <select
//                     aria-label="Filtrer par classe"
//                       value={filterClass}
//                       onChange={(e) => setFilterClass(e.target.value)}
//                       className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-full"
//                     >
//                       <option value="">Toutes les classes</option>
//                       {uniqueClasses.map((className) => (
//                         <option key={className} value={className}>
//                           {className}
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                   <div>
//                     <select
//                     aria-label="Filtrer par chapitre"
//                       value={filterChapter}
//                       onChange={(e) => setFilterChapter(e.target.value)}
//                       className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-full"
//                     >
//                       <option value="">Tous les chapitres</option>
//                       {uniqueChapters.map((chapter) => (
//                         <option key={chapter} value={chapter}>
//                           {chapter}
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                   <Button
//                     onClick={() => {
//                       setSearchTerm("")
//                       setFilterLevel("")
//                       setFilterClass("")
//                       setFilterChapter("")
//                     }}
//                     variant="outline"
//                     size="sm"
//                   >
//                     Réinitialiser
//                   </Button>
//                 </div>
//               </CardContent>
//             </Card>
//           )}

//           {/* Liste des exercices */}
//           {!error && filteredExercises.length === 0 ? (
//             <Card>
//               <CardContent className="text-center py-12">
//                 <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
//                 <h3 className="text-lg font-medium text-gray-900 mb-2">
//                   {searchTerm || filterLevel || filterClass || filterChapter
//                     ? "Aucun exercice trouvé"
//                     : "Aucun exercice créé"}
//                 </h3>
//                 <p className="text-gray-600 mb-4">
//                   {searchTerm || filterLevel || filterClass || filterChapter
//                     ? "Essayez de modifier vos critères de recherche"
//                     : "Commencez par créer votre premier exercice"}
//                 </p>
//                 {!searchTerm && !filterLevel && !filterClass && !filterChapter && (
//                   <Link href="/teacher/create">
//                     <Button>
//                       <Plus className="w-4 h-4 mr-2" />
//                       Créer un exercice
//                     </Button>
//                   </Link>
//                 )}
//               </CardContent>
//             </Card>
//           ) : !error ? (
//             <div className="space-y-6">
//               {filteredExercises.map((exercise) => (
//                 <Card key={exercise.id} className="hover:shadow-lg transition-shadow">
//                   <CardHeader>
//                     <div className="flex justify-between items-start">
//                       <div className="flex-1">
//                         <CardTitle className="text-xl mb-2">{exercise.title}</CardTitle>
//                         <div className="flex items-center gap-2 mb-2">
//                           <Badge variant="secondary">
//                             {exercise.level.charAt(0).toUpperCase() + exercise.level.slice(1)}
//                           </Badge>
//                           <Badge variant="outline">{exercise.className}</Badge>
//                           <Badge variant="outline">{exercise.chapter}</Badge>
//                           <Badge variant="outline">Code: {exercise.code}</Badge>
//                         </div>
//                         <div className="flex items-center gap-4 text-sm text-gray-600">
//                           <div className="flex items-center gap-1">
//                             <FileText className="w-4 h-4" />
//                             {exercise.questions?.length || exercise._count?.questions || 0} question
//                             {(exercise.questions?.length || exercise._count?.questions || 0) > 1 ? "s" : ""}
//                           </div>
//                           <div className="flex items-center gap-1">
//                             <Users className="w-4 h-4" />
//                             {exercise._count?.students || 0} élève{(exercise._count?.students || 0) > 1 ? "s" : ""}
//                           </div>
//                           <span>Créé le {new Date(exercise.createdAt).toLocaleDateString("fr-FR")}</span>
//                         </div>
//                       </div>
//                       <div className="flex items-center gap-2">
//                         <Link href={`/teacher/exercises/${exercise.id}`}>
//                           <Button variant="outline" size="sm">
//                             <Eye className="w-4 h-4 mr-2" />
//                             Voir
//                           </Button>
//                         </Link>
//                         <Link href={`/teacher/exercises/${exercise.id}/edit`}>
//                           <Button size="sm">
//                             <Edit className="w-4 h-4 mr-2" />
//                             Modifier
//                           </Button>
//                         </Link>
//                         <Button
//                           variant="outline"
//                           size="sm"
//                           className="text-red-600 hover:text-red-700 hover:bg-red-50 bg-transparent"
//                           onClick={() => handleDeleteExercise(exercise.id)}
//                         >
//                           <Trash2 className="w-4 h-4" />
//                         </Button>
//                       </div>
//                     </div>
//                   </CardHeader>
//                   <CardContent>
//                     <div className="space-y-4">
//                       {exercise.questions.map((question, index) => (
//                         <div key={question.id} className="border rounded-lg p-4">
//                           <div className="flex justify-between items-center mb-2">
//                             <h4 className="font-medium">Question {index + 1}</h4>
//                             <Button
//                               variant="outline"
//                               size="sm"
//                               onClick={() => toggleAnswerVisibility(exercise.id, question.id)}
//                               className="text-blue-600 hover:text-blue-700"
//                             >
//                               {showAnswers[exercise.id]?.[question.id] ? (
//                                 <>
//                                   <EyeOff className="w-4 h-4 mr-2" />
//                                   Masquer la réponse
//                                 </>
//                               ) : (
//                                 <>
//                                   <Eye className="w-4 h-4 mr-2" />
//                                   Voir la réponse
//                                 </>
//                               )}
//                             </Button>
//                           </div>
//                           <div
//                             className="prose max-w-none text-sm mb-3"
//                             dangerouslySetInnerHTML={{ __html: question.content }}
//                           />
//                           {showAnswers[exercise.id]?.[question.id] && (
//                             <div className="bg-green-50 border border-green-200 rounded-lg p-3">
//                               <p className="text-sm font-medium text-green-800 mb-2">Réponse attendue :</p>
//                               <div
//                                 className="prose max-w-none text-sm text-green-700"
//                                 dangerouslySetInnerHTML={{ __html: question.expectedAnswer }}
//                               />
//                             </div>
//                           )}
//                           {question.showAnswer && (
//                             <Badge variant="outline" className="text-green-600 border-green-600 mt-2">
//                               Visible pour les élèves
//                             </Badge>
//                           )}
//                         </div>
//                       ))}
//                     </div>
//                   </CardContent>
//                 </Card>
//               ))}
//             </div>
//           ) : null}
//         </main>
//       </div>
//     </div>
//   )
// }



"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Plus, Edit, Trash2, Home, AlertCircle, Search, Filter } from "lucide-react"
import Link from "next/link"
import { Sidebar } from "@/components/teacher/sidebar"

interface Exercise {
  id: string
  title: string
  className: string
  level: string
  chapter: string
  code: string
  createdAt: string
  questions: Array<{
    id: string
    content: string
    expectedAnswer: string
    showAnswer: boolean
  }>
  _count?: {
    questions: number
    students: number
  }
}

export default function ExercisesPage() {
  const [activeTab, setActiveTab] = useState("exercises")
  const [exercises, setExercises] = useState<Exercise[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [searchTerm, setSearchTerm] = useState("")
  const [filterLevel, setFilterLevel] = useState("")
  const [filterClass, setFilterClass] = useState("")
  const [filterChapter, setFilterChapter] = useState("")

  useEffect(() => {
    fetchExercises()
  }, [])

  const fetchExercises = async () => {
    setLoading(true)
    setError("")

    try {
      const response = await fetch("/api/exercises", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
        cache: "no-cache",
      })

      const responseText = await response.text()

      if (response.ok) {
        let data
        try {
          data = JSON.parse(responseText)
        } catch (parseError) {
          setError("Erreur de format de réponse")
          return
        }

        if (Array.isArray(data)) {
          setExercises(data)
        } else if (data.exercises && Array.isArray(data.exercises)) {
          setExercises(data.exercises)
        } else {
          setExercises([])
        }
      } else {
        let errorMessage = "Erreur lors du chargement des exercices"
        try {
          const errorData = JSON.parse(responseText)
          errorMessage = errorData.error || errorData.details || errorMessage
        } catch {
          errorMessage = `Erreur serveur (${response.status})`
        }
        setError(errorMessage)
        setExercises([])
      }
    } catch (error) {
      let errorMessage = "Erreur de connexion"
      if (error instanceof Error) {
        errorMessage = error.message
      }
      setError(`Erreur de connexion : ${errorMessage}`)
      setExercises([])
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteExercise = async (exerciseId: string) => {
    if (!confirm("Êtes-vous sûr de vouloir supprimer cet exercice ?")) {
      return
    }

    try {
      const response = await fetch(`/api/exercises/${exerciseId}`, {
        method: "DELETE",
      })

      if (response.ok) {
        alert("Exercice supprimé avec succès")
        fetchExercises()
      } else {
        alert("Erreur lors de la suppression")
      }
    } catch (error) {
      alert("Erreur lors de la suppression")
    }
  }

  const filteredExercises = exercises.filter((exercise) => {
    const matchesSearch =
      exercise.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exercise.chapter.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesLevel = filterLevel === "" || exercise.level === filterLevel
    const matchesClass = filterClass === "" || exercise.className === filterClass
    const matchesChapter = filterChapter === "" || exercise.chapter === filterChapter
    return matchesSearch && matchesLevel && matchesClass && matchesChapter
  })

  const uniqueLevels = Array.from(new Set(exercises.map((ex) => ex.level)))
  const uniqueClasses = Array.from(new Set(exercises.map((ex) => ex.className)))
  const uniqueChapters = Array.from(new Set(exercises.map((ex) => ex.chapter)))

  const getLevelBadgeColor = (level: string) => {
    switch (level.toLowerCase()) {
      case 'seconde':
        return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'premiere':
      case 'première':
        return 'bg-orange-100 text-orange-800 border-orange-200'
      case 'terminal':
      case 'terminale':
        return 'bg-red-100 text-red-800 border-red-200'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <div className="flex-1 ml-64 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Chargement des exercices...</p>
          </div>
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
                <h1 className="text-2xl font-bold text-gray-900">Mes Exercices</h1>
                <p className="text-gray-600 mt-1">Gérez et organisez vos contenus pédagogiques</p>
              </div>
              <div className="flex items-center gap-2">
                <Link href="/">
                  <Button variant="outline" size="sm">
                    <Home className="w-4 h-4 mr-2" />
                    Accueil
                  </Button>
                </Link>
                <Link href="/teacher/create">
                  <Button className="bg-green-600 hover:bg-green-700">
                    <Plus className="w-4 h-4 mr-2" />
                    Nouvel Exercice
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </header>

        <main className="p-6">
          {/* Message d'erreur */}
          {error && (
            <Card className="mb-6 border-red-200 bg-red-50">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 text-red-800">
                  <AlertCircle className="w-5 h-5" />
                  <span className="font-medium">Erreur de chargement</span>
                </div>
                <p className="text-red-700 mt-1">{error}</p>
                <Button
                  onClick={fetchExercises}
                  variant="outline"
                  size="sm"
                  className="mt-3 bg-transparent border-red-300 text-red-700 hover:bg-red-100"
                >
                  Réessayer
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Filtres et recherche */}
          {!error && (
            <Card className="mb-6">
              <CardContent className="p-4">
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
                  <div className="relative">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <Input
                      placeholder="Rechercher titre ou chapitre..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <div className="relative">
                    <Filter className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <select
                      aria-label="Filtrer par niveau"
                      value={filterLevel}
                      onChange={(e) => setFilterLevel(e.target.value)}
                      className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-full"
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
                      aria-label="Filtrer par classe"
                      value={filterClass}
                      onChange={(e) => setFilterClass(e.target.value)}
                      className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-full"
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
                      aria-label="Filtrer par chapitre"
                      value={filterChapter}
                      onChange={(e) => setFilterChapter(e.target.value)}
                      className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-full"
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
          )}

          {/* Tableau des exercices */}
          {!error && filteredExercises.length === 0 ? (
            <Card>
              <CardContent className="text-center py-12">
                <div className="w-12 h-12 text-gray-400 mx-auto mb-4">📚</div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  {searchTerm || filterLevel || filterClass || filterChapter
                    ? "Aucun exercice trouvé"
                    : "Aucun exercice créé"}
                </h3>
                <p className="text-gray-600 mb-4">
                  {searchTerm || filterLevel || filterClass || filterChapter
                    ? "Essayez de modifier vos critères de recherche"
                    : "Commencez par créer votre premier exercice"}
                </p>
                {!searchTerm && !filterLevel && !filterClass && !filterChapter && (
                  <Link href="/teacher/create">
                    <Button>
                      <Plus className="w-4 h-4 mr-2" />
                      Créer un exercice
                    </Button>
                  </Link>
                )}
              </CardContent>
            </Card>
          ) : !error ? (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Liste des exercices ({filteredExercises.length})</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full table-fixed border-collapse">
                    <thead className="bg-gray-50 border-b">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Titre de l'activité
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Chapitre
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Classe
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Niveau
                        </th>
                        <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Questions
                        </th>
                        <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {filteredExercises.map((exercise) => (
                        <tr key={exercise.id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-6 py-4 whitespace-nowrap truncate max-w-[200px]">
                            <Link 
                            title={exercise.title} 
                              href={`/teacher/exercises/${exercise.id}/edit`}
                              className="text-blue-600 hover:text-blue-800 font-medium hover:underline cursor-pointer"
                            >
                              {exercise.title}
                            </Link>
                            <div className="text-xs text-gray-500 mt-1">
                              Code: {exercise.code}
                            
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap truncate max-w-[200px]">
                            <span   title={exercise.chapter} className="text-sm text-gray-900">{exercise.chapter}</span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap truncate max-w-[200px]">
                            <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                              {exercise.className}
                            </Badge>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap truncate max-w-[200px]">
                            <Badge className={getLevelBadgeColor(exercise.level)}>
                              {exercise.level.charAt(0).toUpperCase() + exercise.level.slice(1)}
                            </Badge>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap truncate max-w-[200px]">
                            <span className="text-sm text-gray-900">
                              {exercise.questions?.length || exercise._count?.questions || 0}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap truncate max-w-[200px]">
                            <div className="flex items-center justify-center gap-2">
                              <Link href={`/teacher/exercises/${exercise.id}/edit`}>
                                <Button size="sm" variant="outline">
                                  <Edit className="w-4 h-4" />
                                </Button>
                              </Link>
                              <Button
                                size="sm"
                                variant="outline"
                                className="text-red-600 hover:text-red-700 hover:bg-red-50"
                                onClick={() => handleDeleteExercise(exercise.id)}
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          ) : null}
        </main>
      </div>
    </div>
  )
}