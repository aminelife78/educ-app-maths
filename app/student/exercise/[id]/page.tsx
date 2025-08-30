// "use client"

// import { useState, useEffect, useRef } from "react"
// import { useParams, useSearchParams } from "next/navigation"
// import useSWR from "swr"
// import { CheckCircle, AlertCircle } from "lucide-react"
// import {RichTextEditor} from "@/components/editor/rich-text-editor"

// type Question = {
//   id: string
//   order: number
//   content: string
//   type: "OPEN_ENDED" | "MULTIPLE_CHOICE"
// }

// type Exercise = {
//   id: string
//   title: string
//   description?: string
//   professionalSituation?: string // Ajoutez ceci
//   questions: Question[]
// }

// const fetcher = (url: string) => fetch(url).then((res) => res.json())

// export default function ExercisePage() {
//   const params = useParams()
//   const exerciseId = params.id as string
//   const [studentId, setStudentId] = useState<string | null>(null)
//   const [studentAnswers, setStudentAnswers] = useState<{ [questionId: string]: string }>({})
//   const [saving, setSaving] = useState<{ [questionId: string]: boolean }>({})
//   const [saveStatus, setSaveStatus] = useState<{ [questionId: string]: "success" | "error" | null }>({})
//   const saveTimeouts = useRef<{ [questionId: string]: NodeJS.Timeout }>({})

//   // Charger studentId depuis localStorage
// const searchParams = useSearchParams()
// useEffect(() => {
//   const studentIdFromUrl = searchParams.get('studentId')
//   if (studentIdFromUrl) {
//     setStudentId(studentIdFromUrl)
//   }
// }, [searchParams])

//   // Charger l'exercice
//   const { data: exercise, error: exerciseError } = useSWR<Exercise>(
//     exerciseId ? `/api/exercises/${exerciseId}` : null,
//     fetcher
//   )

//   // Charger les réponses de l'étudiant
//   const { data: answers } = useSWR(
//     exerciseId && studentId
//       ? `/api/student-answers?exerciseId=${exerciseId}&studentId=${studentId}`
//       : null,
//     fetcher
//   )

//   // Pré-remplir les réponses quand elles arrivent
//   useEffect(() => {
//     if (answers && Array.isArray(answers)) {
//       const formattedAnswers = answers.reduce((acc: any, answer: any) => {
//         acc[answer.questionId] = answer.content
//         return acc
//       }, {})
//       setStudentAnswers(formattedAnswers)
//     }
//   }, [answers])

//   // Fonction de sauvegarde
//   const saveAnswer = async (questionId: string, content: string) => {


//     if (!studentId || !exerciseId) {
//       setSaveStatus((prev) => ({ ...prev, [questionId]: "error" }))
//       return
//     }

//     setSaving((prev) => ({ ...prev, [questionId]: true }))
//     setSaveStatus((prev) => ({ ...prev, [questionId]: null }))

//     try {
//       const response = await fetch("/api/student-answers", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           exerciseId,
//           questionId,
//           content,
//           studentId,
//         }),
//       })

//       if (response.ok) {
//         setSaveStatus((prev) => ({ ...prev, [questionId]: "success" }))
//         setTimeout(() => {
//           setSaveStatus((prev) => ({ ...prev, [questionId]: null }))
//         }, 3000)
//       } else {
//         setSaveStatus((prev) => ({ ...prev, [questionId]: "error" }))
//       }
//     } catch (error) {
//       setSaveStatus((prev) => ({ ...prev, [questionId]: "error" }))
//     } finally {
//       setSaving((prev) => ({ ...prev, [questionId]: false }))
//     }
//   }

//   // Déclenchement auto-save (debounce)
//   const handleAnswerChange = (questionId: string, content: string) => {

//     setStudentAnswers((prev) => ({
//       ...prev,
//       [questionId]: content,
//     }))

//     if (saveTimeouts.current[questionId]) {
//       clearTimeout(saveTimeouts.current[questionId])
//     }

//     saveTimeouts.current[questionId] = setTimeout(() => {
//       saveAnswer(questionId, content)
//     }, 1500)
//   }

//   if (exerciseError) return <div className="p-6">❌ Erreur de chargement de l'exercice</div>
//   if (!exercise) return <div className="p-6">⏳ Chargement...</div>

//   return (
//     <div className="p-6 max-w-4xl mx-auto">
//     {/* Header de l'exercice */}
//     <div className="mb-6 border rounded-lg p-4 shadow bg-white">
//       <h2 className="text-2xl font-bold">{exercise.title}</h2>
//       {exercise.description && (
//         <p className="text-gray-600" dangerouslySetInnerHTML={{ __html: exercise.description }} />
//       )}
//     </div>

//     {/* 🔹 AJOUT : Situation professionnelle */}
//   {exercise.professionalSituation && (
//   <div className="mb-6 border rounded-lg p-4 shadow bg-white">
//     <h3 className="text-xl font-semibold mb-3 text-purple-700">
//       Situation Professionnelle
//     </h3>
//     <div 
//       className="prose max-w-none p-4 bg-purple-50 rounded-lg border-l-4 border-purple-500"
//       dangerouslySetInnerHTML={{ __html: exercise.professionalSituation }} 
//     />
//   </div>
// )}
// {/* Liste des questions */}
// <div className="space-y-8">
//   {[...exercise.questions]
//     .sort((a, b) => a.order - b.order)
//     .map((question, index) => (
//       <div
//         key={question.id}
//         className="border-l-4 border-blue-500 rounded-lg p-4 shadow bg-white"
//       >
//         <h3 className="text-lg font-semibold mb-2">
//           Question {index + 1}
//         </h3>
//         <p className="mb-4" dangerouslySetInnerHTML={{ __html: question.content }}/> 

//               {/* Ici ton éditeur enrichi */}
//               <RichTextEditor
//                 value={studentAnswers[question.id] || ""}
//                 onChange={(value) => handleAnswerChange(question.id, value)}
//               />

//               {/* Statut de sauvegarde */}
//               <div className="mt-2 flex items-center gap-2">
//                 {saving[question.id] && (
//                   <div className="flex items-center text-blue-600 text-sm">
//                     <div className="w-4 h-4 mr-1 animate-spin rounded-full border-2 border-current border-t-transparent" />
//                     Sauvegarde...
//                   </div>
//                 )}
//                 {saveStatus[question.id] === "success" && (
//                   <div className="flex items-center text-green-600 text-sm">
//                     <CheckCircle className="w-4 h-4 mr-1" />
//                     Sauvegardé
//                   </div>
//                 )}
//                 {saveStatus[question.id] === "error" && (
//                   <div className="flex items-center text-red-600 text-sm">
//                     <AlertCircle className="w-4 h-4 mr-1" />
//                     Erreur
//                   </div>
//                 )}
//               </div>
//             </div>
//           ))}
//       </div>
//     </div>
//   )
// }



"use client"

import { useState, useEffect, useRef } from "react"
import { useParams, useSearchParams } from "next/navigation"
import useSWR from "swr"
import { CheckCircle, AlertCircle } from "lucide-react"
import {RichTextEditor} from "@/components/editor/rich-text-editor"

type Question = {
  id: string
  order: number
  content: string
  type: "OPEN_ENDED" | "MULTIPLE_CHOICE"
}

type Exercise = {
  id: string
  title: string
  description?: string
  professionalSituation?: string
  questions: Question[]
}

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export default function ExercisePage() {
  const params = useParams()
  const exerciseId = params.id as string
  const searchParams = useSearchParams()
  
  const [studentId, setStudentId] = useState<string | null>(null)
  const [studentAnswers, setStudentAnswers] = useState<{ [questionId: string]: string }>({})
  const [saving, setSaving] = useState<{ [questionId: string]: boolean }>({})
  const [saveStatus, setSaveStatus] = useState<{ [questionId: string]: "success" | "error" | null }>({})
  const [answersLoaded, setAnswersLoaded] = useState(false)
  const saveTimeouts = useRef<{ [questionId: string]: NodeJS.Timeout }>({})

  // Charger studentId depuis URL
  useEffect(() => {
    const studentIdFromUrl = searchParams.get('studentId')
    if (studentIdFromUrl) {
      setStudentId(studentIdFromUrl)
      console.log("✅ Student ID défini:", studentIdFromUrl)
    }
  }, [searchParams])

  // Charger l'exercice
  const { data: exercise, error: exerciseError } = useSWR<Exercise>(
    exerciseId ? `/api/exercises/${exerciseId}` : null,
    fetcher
  )

  // Charger les réponses de l'étudiant avec retry
  const { data: answers, error: answersError, mutate } = useSWR(
    exerciseId && studentId ? `/api/student-answers?exerciseId=${exerciseId}&studentId=${studentId}` : null,
    fetcher,
    {
      shouldRetryOnError: true,
      errorRetryCount: 3,
      onSuccess: (data) => {
        console.log("📡 Réponses reçues de l'API:", data)
      },
      onError: (error) => {
        console.error("❌ Erreur chargement réponses:", error)
      }
    }
  )

  // Pré-remplir les réponses quand elles arrivent
  useEffect(() => {
    console.log("🔄 useEffect answers:", { answers, answersLoaded })
    
    if (answers && Array.isArray(answers)) {
      console.log("📋 Traitement de", answers.length, "réponses")
      
      const formattedAnswers = answers.reduce((acc: any, answer: any) => {
        console.log(`📝 Question ${answer.questionId}:`, answer.content?.substring(0, 50) + "...")
        acc[answer.questionId] = answer.content
        return acc
      }, {})
      
      console.log("✅ Réponses formatées:", formattedAnswers)
      setStudentAnswers(formattedAnswers)
      
      // Délai pour s'assurer que le RichTextEditor est prêt
      setTimeout(() => {
        setAnswersLoaded(true)
        console.log("🎯 Réponses marquées comme chargées")
      }, 300)
      
    } else if (answers !== undefined) {
      // API a répondu mais pas de données
      console.log("📝 Aucune réponse trouvée")
      setAnswersLoaded(true)
    }
  }, [answers])

  // Reset answersLoaded quand l'étudiant change
  useEffect(() => {
    if (studentId) {
      setAnswersLoaded(false)
      setStudentAnswers({})
    }
  }, [studentId])

  // Fonction de sauvegarde
  const saveAnswer = async (questionId: string, content: string) => {
    if (!studentId || !exerciseId) {
      console.error("❌ Missing studentId or exerciseId")
      setSaveStatus((prev) => ({ ...prev, [questionId]: "error" }))
      return
    }

    setSaving((prev) => ({ ...prev, [questionId]: true }))
    setSaveStatus((prev) => ({ ...prev, [questionId]: null }))

    try {
      console.log("💾 Sauvegarde:", { exerciseId, questionId, studentId, contentLength: content.length })
      
      const response = await fetch("/api/student-answers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          exerciseId,
          questionId,
          content,
          studentId,
        }),
      })

      if (response.ok) {
        console.log("✅ Sauvegarde réussie")
        setSaveStatus((prev) => ({ ...prev, [questionId]: "success" }))
        
        // Revalider les données pour garder la cohérence
        setTimeout(() => mutate(), 500)
        
        setTimeout(() => {
          setSaveStatus((prev) => ({ ...prev, [questionId]: null }))
        }, 3000)
      } else {
        console.error("❌ Erreur sauvegarde:", response.status, response.statusText)
        setSaveStatus((prev) => ({ ...prev, [questionId]: "error" }))
      }
    } catch (error) {
      console.error("❌ Erreur réseau:", error)
      setSaveStatus((prev) => ({ ...prev, [questionId]: "error" }))
    } finally {
      setSaving((prev) => ({ ...prev, [questionId]: false }))
    }
  }

  // Déclenchement auto-save (debounce)
  const handleAnswerChange = (questionId: string, content: string) => {
    console.log("✏️ Changement réponse:", questionId, content.substring(0, 30) + "...")
    
    // Mise à jour immédiate du state local
    setStudentAnswers((prev) => ({
      ...prev,
      [questionId]: content,
    }))

    // Debounce pour la sauvegarde
    if (saveTimeouts.current[questionId]) {
      clearTimeout(saveTimeouts.current[questionId])
    }

    saveTimeouts.current[questionId] = setTimeout(() => {
      saveAnswer(questionId, content)
    }, 1500)
  }



  if (exerciseError) return <div className="p-6">❌ Erreur de chargement de l'exercice</div>
  if (!exercise) return <div className="p-6">⏳ Chargement...</div>

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Header de l'exercice */}
      <div className="mb-6 border rounded-lg p-4 shadow bg-white">
        <h2 className="text-2xl font-bold">{exercise.title}</h2>
        {exercise.description && (
          <p className="text-gray-600" dangerouslySetInnerHTML={{ __html: exercise.description }} />
        )}
        
      
      </div>

      {/* Situation professionnelle */}
      {exercise.professionalSituation && (
        <div className="mb-6 border rounded-lg p-4 shadow bg-white">
          <h3 className="text-xl font-semibold mb-3 text-purple-700">
            Situation Professionnelle
          </h3>
          <div 
            className="prose max-w-none p-4 bg-purple-50 rounded-lg border-l-4 border-purple-500"
            dangerouslySetInnerHTML={{ __html: exercise.professionalSituation }} 
          />
        </div>
      )}

      {/* Liste des questions */}
      <div className="space-y-8">
        {[...exercise.questions]
          .sort((a, b) => a.order - b.order)
          .map((question, index) => (
            <div
              key={question.id}
              className="border-l-4 border-blue-500 rounded-lg p-4 shadow bg-white"
            >
              <h3 className="text-lg font-semibold mb-2">
                Question {index + 1}
              </h3>
              <p className="mb-4" dangerouslySetInnerHTML={{ __html: question.content }}/> 

            

              {/* Loading state */}
              {!answersLoaded && (
                <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded flex items-center">
                  <div className="w-4 h-4 mr-2 animate-spin rounded-full border-2 border-blue-500 border-t-transparent"></div>
                  <span className="text-blue-700">Chargement des réponses...</span>
                </div>
              )}

              {/* Éditeur enrichi */}
              {answersLoaded && (
                <RichTextEditor
                  key={`editor-${question.id}-${studentId}-loaded`}
                  value={studentAnswers[question.id] || ""}
                  onChange={(value) => handleAnswerChange(question.id, value)}
                />
              )}

              {/* Statut de sauvegarde */}
              <div className="mt-2 flex items-center gap-2">
                {saving[question.id] && (
                  <div className="flex items-center text-blue-600 text-sm">
                    <div className="w-4 h-4 mr-1 animate-spin rounded-full border-2 border-current border-t-transparent" />
                    Sauvegarde...
                  </div>
                )}
                {saveStatus[question.id] === "success" && (
                  <div className="flex items-center text-green-600 text-sm">
                    <CheckCircle className="w-4 h-4 mr-1" />
                    Sauvegardé
                  </div>
                )}
                {saveStatus[question.id] === "error" && (
                  <div className="flex items-center text-red-600 text-sm">
                    <AlertCircle className="w-4 h-4 mr-1" />
                    Erreur de sauvegarde
                  </div>
                )}
              </div>
            </div>
          ))}
      </div>
    </div>
  )
}