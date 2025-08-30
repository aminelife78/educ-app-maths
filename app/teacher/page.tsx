"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, List, Eye, LogOut, Users, FileText, Home, Target, BarChart3 } from "lucide-react"
import Link from "next/link"
import { Sidebar } from "@/components/teacher/sidebar"
import { useRouter } from "next/navigation"

export default function TeacherDashboard() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("dashboard")
  const [teacherName, setTeacherName] = useState("")

  useEffect(() => {
    // Vérifier si l'utilisateur est connecté
    const session = localStorage.getItem("teacherSession")
    if (!session) {
      router.push("/sign-in")
      return
    }

    const parsedSession = JSON.parse(session)
    setTeacherName(parsedSession.name || "Enseignant")
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("teacherSession")
    router.push("/")
  }

  const stats = [
    { label: "Exercices créés", value: "12", icon: FileText, color: "bg-blue-500" },
    { label: "Classes actives", value: "5", icon: Users, color: "bg-green-500" },
    { label: "Élèves connectés", value: "48", icon: Target, color: "bg-purple-500" },
    { label: "Réponses reçues", value: "156", icon: BarChart3, color: "bg-orange-500" },
  ]

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content */}
      <div className="flex-1 ml-64">
        <header className="bg-white shadow-sm border-b">
          <div className="px-6 py-4">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Tableau de Bord Enseignant</h1>
                <p className="text-gray-600 mt-1">Bienvenue {teacherName} ! Gérez vos exercices et suivez vos élèves</p>
              </div>
              <div className="flex items-center gap-3">
                <Link href="/">
                  <Button variant="outline" size="sm">
                    <Home className="w-4 h-4 mr-2" />
                    Accueil
                  </Button>
                </Link>
                <Button variant="outline" size="sm" onClick={handleLogout}>
                  <LogOut className="w-4 h-4 mr-2" />
                  Déconnexion
                </Button>
              </div>
            </div>
          </div>
        </header>

        <main className="p-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                      <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                    </div>
                    <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                      <stat.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                    <Plus className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">Créer un Exercice</CardTitle>
                    <p className="text-sm text-gray-600 mt-1">Nouveau contenu interactif</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Link href="/teacher/create">
                  <Button className="w-full">Commencer</Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center group-hover:bg-green-200 transition-colors">
                    <List className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">Mes Exercices</CardTitle>
                    <p className="text-sm text-gray-600 mt-1">Gérer le contenu existant</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Link href="/teacher/exercises">
                  <Button variant="outline" className="w-full bg-transparent">
                    Consulter
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center group-hover:bg-purple-200 transition-colors">
                    <Eye className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">Afficher Exercice</CardTitle>
                    <p className="text-sm text-gray-600 mt-1">Présentation en classe</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Link href="/teacher/display">
                  <Button variant="outline" className="w-full bg-transparent">
                    Afficher
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5" />
                Activité Récente
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <FileText className="w-4 h-4 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium">Exercice "Mathématiques Appliquées" créé</p>
                      <p className="text-sm text-gray-600">Il y a 2 heures</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    Voir
                  </Button>
                </div>

                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <Users className="w-4 h-4 text-green-600" />
                    </div>
                    <div>
                      <p className="font-medium">15 nouvelles réponses reçues</p>
                      <p className="text-sm text-gray-600">Il y a 1 heure</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    Consulter
                  </Button>
                </div>

                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                      <Target className="w-4 h-4 text-purple-600" />
                    </div>
                    <div>
                      <p className="font-medium">Classe 2ASSP1 connectée</p>
                      <p className="text-sm text-gray-600">Il y a 30 minutes</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    Voir
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  )
}
