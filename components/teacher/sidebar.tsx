"use client"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Plus, List, Eye, LogOut, BookOpen, Home, BarChart3, Users, Settings } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {  ThemeSwitcher } from "../togleMode"

interface SidebarProps {
  activeTab: string
  setActiveTab: (tab: string) => void
}

export function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const router = useRouter()

  const handleLogout = () => {
    localStorage.removeItem("teacherSession")
    router.push("/")
  }

  const menuItems = [
    { id: "dashboard", label: "Tableau de Bord", icon: BarChart3, href: "/teacher" },
    { id: "exercises", label: "Mes Exercices", icon: List, href: "/teacher/exercises" },
    { id: "create", label: "Créer un Exercice", icon: Plus, href: "/teacher/create" },
    { id: "display", label: "Afficher un Exercice", icon: Eye, href: "/teacher/display" },
    { id: "students", label: "Gestion Classes", icon: Users, href: "/teacher/students" },
    { id: "settings", label: "Paramètres", icon: Settings, href: "/teacher/settings" },
  ]

  return (
    <div className="fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-200 shadow-lg z-40 dark:*:bg-gray-900 dark:border-gray-700 ">
      {/* Logo */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
            <BookOpen className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-900">EduPlatform</h2>
            <p className="text-sm text-gray-600">Enseignant</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="p-4 space-y-2">
        {menuItems.map((item) => (
          <Link key={item.id} href={item.href}>
            <Button
              variant="ghost"
              className={cn(
                "w-full justify-start gap-3 h-12 text-left",
                activeTab === item.id && "bg-blue-50 text-blue-700 border-r-2 border-blue-600",
              )}
              onClick={() => setActiveTab(item.id)}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </Button>
          </Link>
        ))}
      </nav>

      {/* Bottom Actions */}
      <div className="absolute bottom-4 left-4 right-4 space-y-2">
        <Link href="/">
          <Button variant="outline" className="w-full justify-start gap-3 bg-transparent">
            <Home className="w-5 h-5" />
            Accueil
          </Button>
        </Link>
        <Button
          variant="outline"
          className="w-full justify-start gap-3 text-red-600 hover:text-red-700 hover:bg-red-50 bg-transparent"
          onClick={handleLogout}
        >
          <LogOut className="w-5 h-5" />
          Déconnexion
        </Button>
        <ThemeSwitcher/>
      </div>
    </div>
  )
}
