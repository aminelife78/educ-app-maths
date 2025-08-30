// "use client"

// import React, { useState, useEffect } from 'react';
// import { Search, Filter, Download, Eye, CheckCircle, XCircle, Clock, Users, BookOpen, FileText, ArrowLeft, Home } from 'lucide-react';
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { Badge } from "@/components/ui/badge"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
// import Link from "next/link"

// interface Student {
//   id: string;
//   nickname: string;
//   className: string;
//   exerciseId: string;
//   exerciseTitle: string;
//   exerciseChapter: string;
//   exerciseCode: string;
//   lastActiveAt: string;
//   answers: StudentAnswer[];
//   completionRate: number;
//   status: 'completed' | 'in-progress' | 'not-started';
// }

// interface StudentAnswer {
//   id: string;
//   questionId: string;
//   content: string;
//   createdAt: string;
//   updatedAt: string;
//   question: {
//     id: string;
//     content: string;
//     expectedAnswer: string;
//     order: number;
//   };
// }

// interface Exercise {
//   id: string;
//   title: string;
//   className: string;
//   chapter: string;
//   code: string;
//   level: string;
//   createdAt: string;
// }

// const TeacherStudentsPage = () => {
//   const [students, setStudents] = useState<Student[]>([]);
//   const [exercises, setExercises] = useState<Exercise[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [selectedClass, setSelectedClass] = useState('');
//   const [selectedChapter, setSelectedChapter] = useState('');
//   const [selectedExercise, setSelectedExercise] = useState('');
//   const [searchTerm, setSearchTerm] = useState('');

//   // Récupérer les exercices et les données des élèves
//   useEffect(() => {
//     fetchExercises();
//     fetchStudentData();
//   }, []);

//   const fetchExercises = async () => {
//     try {
//       const response = await fetch('/api/exercises');
//       if (response.ok) {
//         const data = await response.json();
//         setExercises(data);
//       }
//     } catch (error) {
//       console.error('Erreur lors du chargement des exercices:', error);
//     }
//   };

//   const fetchStudentData = async () => {
//     try {
//       setLoading(true);
//       const response = await fetch('/api/teacher/students');
//       if (response.ok) {
//         const data = await response.json();
//         setStudents(data);
//       }
//     } catch (error) {
//       console.error('Erreur lors du chargement des données élèves:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Filtres uniques
//   const uniqueClasses = [...new Set(exercises.map(ex => ex.className))];
//   const uniqueChapters = [...new Set(exercises.map(ex => ex.chapter))];
//   const filteredExercises = exercises.filter(ex => 
//     (!selectedClass || ex.className === selectedClass) &&
//     (!selectedChapter || ex.chapter === selectedChapter)
//   );

//   // Filtrage des données
//   const filteredStudents = students.filter(student => {
//     const matchesSearch = !searchTerm || 
//       student.nickname.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       student.exerciseTitle.toLowerCase().includes(searchTerm.toLowerCase());
    
//     const matchesClass = !selectedClass || student.className === selectedClass;
//     const matchesChapter = !selectedChapter || student.exerciseChapter === selectedChapter;
//     const matchesExercise = !selectedExercise || student.exerciseId === selectedExercise;

//     return matchesSearch && matchesClass && matchesChapter && matchesExercise;
//   });

//   const getStatusBadge = (status: string, completionRate: number) => {
//     switch (status) {
//       case 'completed':
//         return <Badge className="bg-green-100 text-green-800"><CheckCircle className="w-3 h-3 mr-1" />Terminé</Badge>;
//       case 'in-progress':
//         return <Badge className="bg-yellow-100 text-yellow-800"><Clock className="w-3 h-3 mr-1" />En cours ({completionRate}%)</Badge>;
//       default:
//         return <Badge className="bg-gray-100 text-gray-800"><XCircle className="w-3 h-3 mr-1" />Non commencé</Badge>;
//     }
//   };

//   const exportToCSV = () => {
//     const headers = ['Nom', 'Classe', 'Exercice', 'Chapitre', 'Code', 'Statut', 'Taux de completion', 'Dernière activité'];
//     const csvContent = [
//       headers.join(','),
//       ...filteredStudents.map(student => [
//         student.nickname,
//         student.className,
//         student.exerciseTitle,
//         student.exerciseChapter,
//         student.exerciseCode,
//         student.status === 'completed' ? 'Terminé' : student.status === 'in-progress' ? 'En cours' : 'Non commencé',
//         `${student.completionRate}%`,
//         new Date(student.lastActiveAt).toLocaleDateString('fr-FR')
//       ].join(','))
//     ].join('\n');

//     const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
//     const link = document.createElement('a');
//     const url = URL.createObjectURL(blob);
//     link.setAttribute('href', url);
//     link.setAttribute('download', 'rapport-eleves.csv');
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
//   };

//   const StudentAnswersDialog = ({ student }: { student: Student }) => (
//     <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
//       <DialogHeader>
//         <DialogTitle>Réponses de {student.nickname}</DialogTitle>
//         <DialogDescription>
//           {student.exerciseTitle} - {student.className}
//         </DialogDescription>
//       </DialogHeader>
      
//       <div className="space-y-6">
//         <div className="grid grid-cols-3 gap-4">
//           <div className="text-center p-3 bg-blue-50 rounded-lg">
//             <div className="text-2xl font-bold text-blue-600">{student.answers.length}</div>
//             <div className="text-sm text-gray-600">Réponses données</div>
//           </div>
//           <div className="text-center p-3 bg-green-50 rounded-lg">
//             <div className="text-2xl font-bold text-green-600">{student.completionRate}%</div>
//             <div className="text-sm text-gray-600">Progression</div>
//           </div>
//           <div className="text-center p-3 bg-purple-50 rounded-lg">
//             <div className="text-2xl font-bold text-purple-600">
//               {new Date(student.lastActiveAt).toLocaleDateString('fr-FR')}
//             </div>
//             <div className="text-sm text-gray-600">Dernière activité</div>
//           </div>
//         </div>

//         <div className="space-y-4">
//           {student.answers
//             .sort((a, b) => a.question.order - b.question.order)
//             .map((answer, index) => (
//             <Card key={answer.id}>
//               <CardHeader>
//                 <CardTitle className="text-lg">Question {index + 1}</CardTitle>
//               </CardHeader>
//               <CardContent className="space-y-4">
//                 <div>
//                   <h4 className="font-semibold text-gray-700 mb-2">Énoncé :</h4>
//                   <div 
//                     className="prose max-w-none text-sm bg-gray-50 p-3 rounded"
//                     dangerouslySetInnerHTML={{ __html: answer.question.content }}
//                   />
//                 </div>
                
//                 <div>
//                   <h4 className="font-semibold text-gray-700 mb-2">Réponse de l'élève :</h4>
//                   <div className="bg-blue-50 p-3 rounded border-l-4 border-blue-500" >
//                     <p className="whitespace-pre-wrap" dangerouslySetInnerHTML={{ __html: answer.content }}   />
//                   </div>
//                 </div>

//                 <div>
//                   <h4 className="font-semibold text-gray-700 mb-2">Réponse attendue :</h4>
//                   <div 
//                     className="prose max-w-none text-sm bg-green-50 p-3 rounded border-l-4 border-green-500"
//                     dangerouslySetInnerHTML={{ __html: answer.question.expectedAnswer }}
//                   />
//                 </div>

//                 <div className="text-xs text-gray-500 flex justify-between">
//                   <span>Créée le : {new Date(answer.createdAt).toLocaleString('fr-FR')}</span>
//                   <span>Modifiée le : {new Date(answer.updatedAt).toLocaleString('fr-FR')}</span>
//                 </div>
//               </CardContent>
//             </Card>
//           ))}
//         </div>
//       </div>
//     </DialogContent>
//   );

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Header */}
//       <header className="bg-white shadow-sm border-b">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
//           <div className="flex justify-between items-center">
//             <div className="flex items-center gap-4">
//               <Link href="/teacher">
//                 <Button variant="outline" size="sm">
//                   <ArrowLeft className="w-4 h-4 mr-2" />
//                   Retour
//                 </Button>
//               </Link>
//               <div>
//                 <h1 className="text-2xl font-bold text-gray-900">Suivi des Élèves</h1>
//                 <p className="text-gray-600">Consultez les réponses des élèves par exercice</p>
//               </div>
//             </div>
//             <div className="flex items-center gap-2">
//               <Button onClick={exportToCSV} variant="outline" size="sm">
//                 <Download className="w-4 h-4 mr-2" />
//                 Exporter CSV
//               </Button>
//               <Link href="/">
//                 <Button variant="outline" size="sm">
//                   <Home className="w-4 h-4 mr-2" />
//                   Accueil
//                 </Button>
//               </Link>
//             </div>
//           </div>
//         </div>
//       </header>

//       <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         {/* Statistiques */}
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
//           <Card>
//             <CardContent className="p-6">
//               <div className="flex items-center">
//                 <Users className="h-8 w-8 text-blue-600" />
//                 <div className="ml-4">
//                   <p className="text-sm font-medium text-gray-600">Total Élèves</p>
//                   <p className="text-2xl font-bold text-gray-900">{students.length}</p>
//                 </div>
//               </div>
//             </CardContent>
//           </Card>

//           <Card>
//             <CardContent className="p-6">
//               <div className="flex items-center">
//                 <BookOpen className="h-8 w-8 text-green-600" />
//                 <div className="ml-4">
//                   <p className="text-sm font-medium text-gray-600">Exercices Actifs</p>
//                   <p className="text-2xl font-bold text-gray-900">{exercises.length}</p>
//                 </div>
//               </div>
//             </CardContent>
//           </Card>

//           <Card>
//             <CardContent className="p-6">
//               <div className="flex items-center">
//                 <CheckCircle className="h-8 w-8 text-green-600" />
//                 <div className="ml-4">
//                   <p className="text-sm font-medium text-gray-600">Terminés</p>
//                   <p className="text-2xl font-bold text-gray-900">
//                     {students.filter(s => s.status === 'completed').length}
//                   </p>
//                 </div>
//               </div>
//             </CardContent>
//           </Card>

//           <Card>
//             <CardContent className="p-6">
//               <div className="flex items-center">
//                 <Clock className="h-8 w-8 text-yellow-600" />
//                 <div className="ml-4">
//                   <p className="text-sm font-medium text-gray-600">En Cours</p>
//                   <p className="text-2xl font-bold text-gray-900">
//                     {students.filter(s => s.status === 'in-progress').length}
//                   </p>
//                 </div>
//               </div>
//             </CardContent>
//           </Card>
//         </div>

//         {/* Filtres */}
//         <Card className="mb-8">
//           <CardHeader>
//             <CardTitle className="flex items-center gap-2">
//               <Filter className="w-5 h-5" />
//               Filtres
//             </CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
//               <div>
//                 <label className="text-sm font-medium text-gray-700 mb-2 block">Recherche</label>
//                 <div className="relative">
//                   <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
//                   <Input
//                     placeholder="Nom d'élève ou exercice..."
//                     value={searchTerm}
//                     onChange={(e) => setSearchTerm(e.target.value)}
//                     className="pl-10"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label className="text-sm font-medium text-gray-700 mb-2 block">Classe</label>
//                 <Select value={selectedClass || "all"} onValueChange={(value) => setSelectedClass(value === "all" ? "" : value)}>
//                   <SelectTrigger>
//                     <SelectValue placeholder="Toutes les classes" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="all">Toutes les classes</SelectItem>
//                     {uniqueClasses.map(className => (
//                       <SelectItem key={className} value={className}>{className}</SelectItem>
//                     ))}
//                   </SelectContent>
//                 </Select>
//               </div>

//               <div>
//                 <label className="text-sm font-medium text-gray-700 mb-2 block">Chapitre</label>
//                 <Select value={selectedChapter || "all"} onValueChange={(value) => setSelectedChapter(value === "all" ? "" : value)}>
//                   <SelectTrigger>
//                     <SelectValue placeholder="Tous les chapitres" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="all">Tous les chapitres</SelectItem>
//                     {uniqueChapters.map(chapter => (
//                       <SelectItem key={chapter} value={chapter}>{chapter}</SelectItem>
//                     ))}
//                   </SelectContent>
//                 </Select>
//               </div>

//               <div>
//                 <label className="text-sm font-medium text-gray-700 mb-2 block">Exercice</label>
//                 <Select value={selectedExercise || "all"} onValueChange={(value) => setSelectedExercise(value === "all" ? "" : value)}>
//                   <SelectTrigger>
//                     <SelectValue placeholder="Tous les exercices" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="all">Tous les exercices</SelectItem>
//                     {filteredExercises.map(exercise => (
//                       <SelectItem key={exercise.id} value={exercise.id}>
//                         {exercise.title} ({exercise.code})
//                       </SelectItem>
//                     ))}
//                   </SelectContent>
//                 </Select>
//               </div>
//             </div>

//             <div className="mt-4 flex justify-between items-center">
//               <p className="text-sm text-gray-600">
//                 {filteredStudents.length} élève(s) trouvé(s)
//               </p>
//               <Button
//                 variant="outline"
//                 size="sm"
//                 onClick={() => {
//                   setSearchTerm('');
//                   setSelectedClass('');
//                   setSelectedChapter('');
//                   setSelectedExercise('');
//                 }}
//               >
//                 Réinitialiser les filtres
//               </Button>
//             </div>
//           </CardContent>
//         </Card>

//         {/* Tableau des résultats */}
//         <Card>
//           <CardHeader>
//             <CardTitle className="flex items-center gap-2">
//               <FileText className="w-5 h-5" />
//               Réponses des Élèves
//             </CardTitle>
//           </CardHeader>
//           <CardContent>
//             {loading ? (
//               <div className="flex justify-center items-center py-12">
//                 <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
//               </div>
//             ) : filteredStudents.length === 0 ? (
//               <div className="text-center py-12">
//                 <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
//                 <p className="text-gray-600">Aucun élève trouvé avec ces critères</p>
//               </div>
//             ) : (
//               <div className="overflow-x-auto">
//                 <Table>
//                   <TableHeader>
//                     <TableRow>
//                       <TableHead>Élève</TableHead>
//                       <TableHead>Classe</TableHead>
//                       <TableHead>Exercice</TableHead>
//                       <TableHead>Chapitre</TableHead>
//                       <TableHead>Code</TableHead>
//                       <TableHead>Statut</TableHead>
//                       <TableHead>Progression</TableHead>
//                       <TableHead>Dernière activité</TableHead>
//                       <TableHead>Actions</TableHead>
//                     </TableRow>
//                   </TableHeader>
//                   <TableBody>
//                     {filteredStudents.map((student) => (
//                       <TableRow key={student.id}>
//                         <TableCell className="font-medium">{student.nickname}</TableCell>
//                         <TableCell>
//                           <Badge variant="outline">{student.className}</Badge>
//                         </TableCell>
//                         <TableCell className="max-w-xs truncate">{student.exerciseTitle}</TableCell>
//                         <TableCell>{student.exerciseChapter}</TableCell>
//                         <TableCell>
//                           <Badge variant="secondary">{student.exerciseCode}</Badge>
//                         </TableCell>
//                         <TableCell>{getStatusBadge(student.status, student.completionRate)}</TableCell>
//                         <TableCell>
//                           <div className="flex items-center gap-2">
//                             <div className="w-full bg-gray-200 rounded-full h-2">
//                               <div
//                                 className="bg-blue-600 h-2 rounded-full"
//                                 style={{ width: `${student.completionRate}%` }}
//                               ></div>
//                             </div>
//                             <span className="text-sm text-gray-600">{student.completionRate}%</span>
//                           </div>
//                         </TableCell>
//                         <TableCell className="text-sm text-gray-600">
//                           {new Date(student.lastActiveAt).toLocaleDateString('fr-FR')}
//                         </TableCell>
//                         <TableCell>
//                           <Dialog>
//                             <DialogTrigger asChild>
//                               <Button variant="outline" size="sm">
//                                 <Eye className="w-4 h-4 mr-2" />
//                                 Voir réponses
//                               </Button>
//                             </DialogTrigger>
//                             <StudentAnswersDialog student={student} />
//                           </Dialog>
//                         </TableCell>
//                       </TableRow>
//                     ))}
//                   </TableBody>
//                 </Table>
//               </div>
//             )}
//           </CardContent>
//         </Card>
//       </main>
//     </div>
//   );
// };

// export default TeacherStudentsPage;


"use client"

import React, { useState, useEffect } from 'react';
import { Search, Filter, Download, Eye, CheckCircle, XCircle, Clock, Users, BookOpen, FileText, ArrowLeft, Home, TrendingUp } from 'lucide-react';
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import Link from "next/link"

interface Student {
  id: string;
  nickname: string;
  className: string;
  exerciseId: string;
  exerciseTitle: string;
  exerciseChapter: string;
  exerciseCode: string;
  lastActiveAt: string;
  answers: StudentAnswer[];
  completionRate: number;
  status: 'completed' | 'in-progress' | 'not-started';
}

interface StudentAnswer {
  id: string;
  questionId: string;
  content: string;
  createdAt: string;
  updatedAt: string;
  question: {
    id: string;
    content: string;
    expectedAnswer: string;
    order: number;
  };
}

interface Exercise {
  id: string;
  title: string;
  className: string;
  chapter: string;
  code: string;
  level: string;
  createdAt: string;
}

const TeacherStudentsPage = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedChapter, setSelectedChapter] = useState('');
  const [selectedExercise, setSelectedExercise] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  // Récupérer les exercices et les données des élèves
  useEffect(() => {
    fetchExercises();
    fetchStudentData();
  }, []);

  const fetchExercises = async () => {
    try {
      const response = await fetch('/api/exercises');
      if (response.ok) {
        const data = await response.json();
        setExercises(data);
      }
    } catch (error) {
      console.error('Erreur lors du chargement des exercices:', error);
    }
  };

  const fetchStudentData = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/teacher/students');
      if (response.ok) {
        const data = await response.json();
        setStudents(data);
      }
    } catch (error) {
      console.error('Erreur lors du chargement des données élèves:', error);
    } finally {
      setLoading(false);
    }
  };

  // Filtres uniques
const uniqueClasses = Array.from(new Set(exercises.map(ex => ex.className).filter(Boolean)));
const uniqueChapters = Array.from(new Set(exercises.map(ex => ex.chapter).filter(Boolean)));

  const filteredExercises = exercises.filter(ex => 
    (!selectedClass || ex.className === selectedClass) &&
    (!selectedChapter || ex.chapter === selectedChapter)
  );

  // Filtrage des données
  const filteredStudents = students.filter(student => {
    const matchesSearch = !searchTerm || 
      student.nickname.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.exerciseTitle.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesClass = !selectedClass || student.className === selectedClass;
    const matchesChapter = !selectedChapter || student.exerciseChapter === selectedChapter;
    const matchesExercise = !selectedExercise || student.exerciseId === selectedExercise;

    return matchesSearch && matchesClass && matchesChapter && matchesExercise;
  });

  const getStatusBadge = (status: string, completionRate: number) => {
    switch (status) {
      case 'completed':
        return (
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
            <CheckCircle className="w-3.5 h-3.5" />
            Terminé
          </div>
        );
      case 'in-progress':
        return (
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200">
            <Clock className="w-3.5 h-3.5" />
            En cours
          </div>
        );
      default:
        return (
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-slate-100 text-slate-600 border border-slate-200">
            <XCircle className="w-3.5 h-3.5" />
            Non commencé
          </div>
        );
    }
  };

  const getProgressColor = (rate: number) => {
    if (rate >= 80) return "bg-emerald-500";
    if (rate >= 60) return "bg-blue-500";
    if (rate >= 40) return "bg-amber-500";
    return "bg-red-400";
  };

  const exportToCSV = () => {
    const headers = ['Nom', 'Classe', 'Exercice', 'Chapitre', 'Code', 'Statut', 'Taux de completion', 'Dernière activité'];
    const csvContent = [
      headers.join(','),
      ...filteredStudents.map(student => [
        student.nickname,
        student.className,
        student.exerciseTitle,
        student.exerciseChapter,
        student.exerciseCode,
        student.status === 'completed' ? 'Terminé' : student.status === 'in-progress' ? 'En cours' : 'Non commencé',
        `${student.completionRate}%`,
        new Date(student.lastActiveAt).toLocaleDateString('fr-FR')
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'rapport-eleves.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const StudentAnswersDialog = ({ student }: { student: Student }) => (
    <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden bg-white rounded-2xl shadow-2xl">
      <DialogHeader className="border-b border-slate-100 pb-6">
        <DialogTitle className="text-2xl font-bold text-slate-900">
          Réponses de {student.nickname}
        </DialogTitle>
        <DialogDescription className="text-slate-600 mt-1">
          {student.exerciseTitle} • {student.className}
        </DialogDescription>
      </DialogHeader>
      
      <div className="space-y-8 overflow-y-auto max-h-[calc(90vh-180px)] p-6">
        <div className="grid grid-cols-3 gap-6">
          <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl border border-blue-100">
            <div className="text-3xl font-bold text-blue-600 mb-2">{student.answers.length}</div>
            <div className="text-sm font-medium text-blue-700">Réponses données</div>
          </div>
          <div className="text-center p-6 bg-gradient-to-br from-emerald-50 to-green-50 rounded-2xl border border-emerald-100">
            <div className="text-3xl font-bold text-emerald-600 mb-2">{student.completionRate}%</div>
            <div className="text-sm font-medium text-emerald-700">Progression</div>
          </div>
          <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl border border-purple-100">
            <div className="text-3xl font-bold text-purple-600 mb-2">
              {new Date(student.lastActiveAt).toLocaleDateString('fr-FR')}
            </div>
            <div className="text-sm font-medium text-purple-700">Dernière activité</div>
          </div>
        </div>

        <div className="space-y-8">
          {student.answers.length > 0 ? (
            student.answers
              .sort((a, b) => a.question.order - b.question.order)
              .map((answer, index) => (
              <div key={answer.id} className="bg-slate-50 rounded-2xl p-6 border border-slate-200">
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-slate-900 mb-3">Question {index + 1}</h3>
                  <div 
                    className="prose prose-sm max-w-none text-slate-700 bg-white p-4 rounded-xl border border-slate-200"
                    dangerouslySetInnerHTML={{ __html: answer.question.content }}
                  />
                </div>
                
                <div className="mb-6">
                  <h4 className="font-semibold text-slate-700 mb-3 flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    Réponse de l'élève
                  </h4>
                  <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                    <p className="text-slate-800 whitespace-pre-wrap" dangerouslySetInnerHTML={{ __html: answer.content }} />
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="font-semibold text-slate-700 mb-3 flex items-center gap-2">
                    <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
                    Réponse attendue
                  </h4>
                  <div 
                    className="prose prose-sm max-w-none text-slate-700 bg-emerald-50 border border-emerald-200 rounded-xl p-4"
                    dangerouslySetInnerHTML={{ __html: answer.question.expectedAnswer }}
                  />
                </div>

                <div className="flex justify-between text-xs text-slate-500 pt-4 border-t border-slate-200">
                  <span>Créée le {new Date(answer.createdAt).toLocaleString('fr-FR')}</span>
                  <span>Modifiée le {new Date(answer.updatedAt).toLocaleString('fr-FR')}</span>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12">
              <FileText className="w-16 h-16 text-slate-300 mx-auto mb-4" />
              <p className="text-slate-500 text-lg">Aucune réponse disponible</p>
            </div>
          )}
        </div>
      </div>
    </DialogContent>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/30">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-white/20 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-6">
              <Link href="/teacher">
                <Button variant="outline" size="sm" className="flex items-center gap-3 px-4 py-2.5 bg-white rounded-xl border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-all duration-200 shadow-sm hover:shadow-md">
                  <ArrowLeft className="w-4 h-4" />
                  <span className="font-medium">Retour</span>
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
                  Suivi des Élèves
                </h1>
                <p className="text-slate-600 mt-1">Consultez les réponses des élèves par exercice</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button 
                onClick={exportToCSV} 
                variant="outline" 
                size="sm"
                className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 shadow-lg hover:shadow-xl font-medium border-0"
              >
                <Download className="w-4 h-4" />
                Exporter CSV
              </Button>
              <Link href="/">
                <Button variant="outline" size="sm" className="flex items-center gap-2 px-4 py-2.5 bg-white rounded-xl border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-all duration-200 shadow-sm hover:shadow-md font-medium">
                  <Home className="w-4 h-4" />
                  Accueil
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Statistiques */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white rounded-2xl shadow-sm border border-white/50 hover:shadow-lg transition-all duration-300 group">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 mb-1">Total Élèves</p>
                  <p className="text-3xl font-bold text-slate-900">{students.length}</p>
                </div>
                <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                  <Users className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="mt-4 flex items-center text-sm">
                <TrendingUp className="w-4 h-4 text-emerald-500 mr-1" />
                <span className="text-emerald-600 font-medium">Actif ce mois</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white rounded-2xl shadow-sm border border-white/50 hover:shadow-lg transition-all duration-300 group">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 mb-1">Exercices Actifs</p>
                  <p className="text-3xl font-bold text-slate-900">{exercises.length}</p>
                </div>
                <div className="p-3 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                  <BookOpen className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="mt-4 flex items-center text-sm">
                <span className="text-slate-500">Disponibles</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white rounded-2xl shadow-sm border border-white/50 hover:shadow-lg transition-all duration-300 group">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 mb-1">Terminés</p>
                  <p className="text-3xl font-bold text-slate-900">
                    {students.filter(s => s.status === 'completed').length}
                  </p>
                </div>
                <div className="p-3 bg-gradient-to-br from-emerald-500 to-green-500 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                  <CheckCircle className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="mt-4 flex items-center text-sm">
                <span className="text-emerald-600 font-medium">
                  {students.length > 0 ? Math.round((students.filter(s => s.status === 'completed').length / students.length) * 100) : 0}% du total
                </span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white rounded-2xl shadow-sm border border-white/50 hover:shadow-lg transition-all duration-300 group">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 mb-1">En Cours</p>
                  <p className="text-3xl font-bold text-slate-900">
                    {students.filter(s => s.status === 'in-progress').length}
                  </p>
                </div>
                <div className="p-3 bg-gradient-to-br from-amber-500 to-orange-500 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                  <Clock className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="mt-4 flex items-center text-sm">
                <span className="text-amber-600 font-medium">En progression</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filtres */}
        <Card className="bg-white rounded-2xl shadow-sm border border-white/50 mb-8">
          <CardHeader className="border-b border-slate-100">
            <CardTitle className="text-lg font-semibold text-slate-900 flex items-center gap-2">
              <Filter className="w-5 h-5 text-slate-600" />
              Filtres
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Recherche</label>
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                  <Input
                    placeholder="Nom d'élève ou exercice..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Classe</label>
                <Select value={selectedClass || "all"} onValueChange={(value) => setSelectedClass(value === "all" ? "" : value)}>
                  <SelectTrigger className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200">
                    <SelectValue placeholder="Toutes les classes" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Toutes les classes</SelectItem>
                    {uniqueClasses.map(className => (
                      <SelectItem key={className} value={className}>{className}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Chapitre</label>
                <Select value={selectedChapter || "all"} onValueChange={(value) => setSelectedChapter(value === "all" ? "" : value)}>
                  <SelectTrigger className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200">
                    <SelectValue placeholder="Tous les chapitres" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tous les chapitres</SelectItem>
                    {uniqueChapters.map(chapter => (
                      <SelectItem key={chapter} value={chapter}>{chapter}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Exercice</label>
                <Select value={selectedExercise || "all"} onValueChange={(value) => setSelectedExercise(value === "all" ? "" : value)}>
                  <SelectTrigger className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200">
                    <SelectValue placeholder="Tous les exercices" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tous les exercices</SelectItem>
                    {filteredExercises.map(exercise => (
                      <SelectItem key={exercise.id} value={exercise.id}>
                        {exercise.title} ({exercise.code})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="mt-6 flex justify-between items-center">
              <p className="text-sm text-slate-600">
                <span className="font-semibold text-slate-900">{filteredStudents.length}</span> élève(s) trouvé(s)
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setSearchTerm('');
                  setSelectedClass('');
                  setSelectedChapter('');
                  setSelectedExercise('');
                }}
                className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors duration-200"
              >
                Réinitialiser les filtres
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Tableau des résultats */}
        <Card className="bg-white rounded-2xl shadow-sm border border-white/50">
          <CardHeader className="border-b border-slate-100">
            <CardTitle className="text-lg font-semibold text-slate-900 flex items-center gap-2">
              <FileText className="w-5 h-5 text-slate-600" />
              Réponses des Élèves
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            {loading ? (
              <div className="flex justify-center items-center py-16">
                <div className="animate-spin rounded-full h-10 w-10 border-4 border-blue-200 border-t-blue-600"></div>
              </div>
            ) : filteredStudents.length === 0 ? (
              <div className="text-center py-16">
                <Users className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-slate-900 mb-2">Aucun élève trouvé</h3>
                <p className="text-slate-500">Essayez d'ajuster vos critères de recherche</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="border-b border-slate-200">
                      <TableHead className="text-left py-4 px-2 text-sm font-semibold text-slate-900">Élève</TableHead>
                      <TableHead className="text-left py-4 px-2 text-sm font-semibold text-slate-900">Classe</TableHead>
                      <TableHead className="text-left py-4 px-2 text-sm font-semibold text-slate-900">Exercice</TableHead>
                      <TableHead className="text-left py-4 px-2 text-sm font-semibold text-slate-900">Chapitre</TableHead>
                      <TableHead className="text-left py-4 px-2 text-sm font-semibold text-slate-900">Code</TableHead>
                      <TableHead className="text-left py-4 px-2 text-sm font-semibold text-slate-900">Statut</TableHead>
                      <TableHead className="text-left py-4 px-2 text-sm font-semibold text-slate-900">Progression</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredStudents.map((student) => (
                      <TableRow key={student.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors duration-150">
                        <TableCell className="py-4 px-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <div className="flex items-center gap-3 cursor-pointer group">
                                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                                  {student.nickname.charAt(0)}
                                </div>
                                <span className="font-medium text-slate-900 group-hover:text-blue-600 transition-colors duration-200 underline-offset-4 group-hover:underline">
                                  {student.nickname}
                                </span>
                              </div>
                            </DialogTrigger>
                            <StudentAnswersDialog student={student} />
                          </Dialog>
                        </TableCell>
                        <TableCell className="py-4 px-2">
                          <Badge variant="outline" className="inline-flex px-3 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200">
                            {student.className}
                          </Badge>
                        </TableCell>
                        <TableCell className="py-4 px-2 max-w-xs">
                          <p className="text-sm font-medium text-slate-900 truncate">{student.exerciseTitle}</p>
                        </TableCell>
                        <TableCell className="py-4 px-2 text-sm text-slate-600">{student.exerciseChapter}</TableCell>
                        <TableCell className="py-4 px-2">
                          <Badge variant="secondary" className="inline-flex px-3 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200">
                            {student.exerciseCode}
                          </Badge>
                        </TableCell>
                        <TableCell className="py-4 px-2">{getStatusBadge(student.status, student.completionRate)}</TableCell>
                        <TableCell className="py-4 px-2">
                          <div className="flex items-center gap-3">
                            <div className="flex-1 bg-slate-200 rounded-full h-2 min-w-[80px]">
                              <div
                                className={`h-2 rounded-full transition-all duration-300 ${getProgressColor(student.completionRate)}`}
                                style={{ width: `${student.completionRate}%` }}
                              />
                            </div>
                            <span className="text-sm font-medium text-slate-700 min-w-[45px]">{student.completionRate}%</span>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default TeacherStudentsPage;