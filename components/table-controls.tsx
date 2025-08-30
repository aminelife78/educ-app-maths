"use client"

import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Plus, Minus, TableIcon, MoreHorizontal, AlignLeft, AlignCenter, AlignRight, Palette } from "lucide-react"
import type { Editor } from "@tiptap/react"

interface TableControlsProps {
  editor: Editor
}

export function TableControls({ editor }: TableControlsProps) {
  const insertTable = () => {
    editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()
  }

  const addRowBefore = () => {
    editor.chain().focus().addRowBefore().run()
  }

  const addRowAfter = () => {
    editor.chain().focus().addRowAfter().run()
  }

  const deleteRow = () => {
    editor.chain().focus().deleteRow().run()
  }

  const addColumnBefore = () => {
    editor.chain().focus().addColumnBefore().run()
  }

  const addColumnAfter = () => {
    editor.chain().focus().addColumnAfter().run()
  }

  const deleteColumn = () => {
    editor.chain().focus().deleteColumn().run()
  }

  const deleteTable = () => {
    editor.chain().focus().deleteTable().run()
  }

  const mergeCells = () => {
    editor.chain().focus().mergeCells().run()
  }

  const splitCell = () => {
    editor.chain().focus().splitCell().run()
  }

  const toggleHeaderColumn = () => {
    editor.chain().focus().toggleHeaderColumn().run()
  }

  const toggleHeaderRow = () => {
    editor.chain().focus().toggleHeaderRow().run()
  }

  const setCellAttribute = (attribute: string, value: string) => {
    editor.chain().focus().setCellAttribute(attribute, value).run()
  }

  const isInTable = editor.isActive("table")

  return (
    <div className="flex items-center gap-1">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="sm">
            <TableIcon className="w-4 h-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem onClick={insertTable}>
            <Plus className="w-4 h-4 mr-2" />
            Insérer tableau
          </DropdownMenuItem>
          {isInTable && (
            <>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={addColumnBefore}>
                <Plus className="w-4 h-4 mr-2" />
                Ajouter une colonne avant
              </DropdownMenuItem>
              <DropdownMenuItem onClick={addColumnAfter}>
                <Plus className="w-4 h-4 mr-2" />
                Ajouter une colonne après
              </DropdownMenuItem>
              <DropdownMenuItem onClick={deleteColumn} className="text-red-600">
                <Minus className="w-4 h-4 mr-2" />
                Supprimer la colonne
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={addRowBefore}>
                <Plus className="w-4 h-4 mr-2" />
                Ajouter une ligne avant
              </DropdownMenuItem>
              <DropdownMenuItem onClick={addRowAfter}>
                <Plus className="w-4 h-4 mr-2" />
                Ajouter une ligne après
              </DropdownMenuItem>
              <DropdownMenuItem onClick={deleteRow} className="text-red-600">
                <Minus className="w-4 h-4 mr-2" />
                Supprimer la ligne
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={deleteTable} className="text-red-600">
                <Minus className="w-4 h-4 mr-2" />
                Supprimer le tableau
              </DropdownMenuItem>
            </>
          )}
        </DropdownMenuContent>
      </DropdownMenu>

      {isInTable && (
        <>
          {/* Cellules */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" title="Options de cellules">
                <MoreHorizontal className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onClick={mergeCells}>Fusionner les cellules</DropdownMenuItem>
              <DropdownMenuItem onClick={splitCell}>Diviser la cellule</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={toggleHeaderRow}>Basculer ligne d'en-tête</DropdownMenuItem>
              <DropdownMenuItem onClick={toggleHeaderColumn}>Basculer colonne d'en-tête</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Alignement */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" title="Alignement">
                <AlignLeft className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onClick={() => setCellAttribute("textAlign", "left")}>
                <AlignLeft className="w-4 h-4 mr-2" />
                Aligner à gauche
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setCellAttribute("textAlign", "center")}>
                <AlignCenter className="w-4 h-4 mr-2" />
                Centrer
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setCellAttribute("textAlign", "right")}>
                <AlignRight className="w-4 h-4 mr-2" />
                Aligner à droite
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Couleurs */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" title="Couleurs">
                <Palette className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onClick={() => setCellAttribute("backgroundColor", "#f8f9fa")}>
                <div className="w-4 h-4 mr-2 bg-gray-100 border rounded"></div>
                Gris clair
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setCellAttribute("backgroundColor", "#e3f2fd")}>
                <div className="w-4 h-4 mr-2 bg-blue-100 border rounded"></div>
                Bleu clair
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setCellAttribute("backgroundColor", "#e8f5e8")}>
                <div className="w-4 h-4 mr-2 bg-green-100 border rounded"></div>
                Vert clair
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setCellAttribute("backgroundColor", "#fff3e0")}>
                <div className="w-4 h-4 mr-2 bg-orange-100 border rounded"></div>
                Orange clair
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setCellAttribute("backgroundColor", "#fce4ec")}>
                <div className="w-4 h-4 mr-2 bg-pink-100 border rounded"></div>
                Rose clair
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => setCellAttribute("backgroundColor", "")}>
                Supprimer la couleur
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Separator orientation="vertical" className="h-6 mx-1" />
        </>
      )}
    </div>
  )
}
