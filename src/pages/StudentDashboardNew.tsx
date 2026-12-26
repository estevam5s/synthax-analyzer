import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { StudentOverview } from './student/StudentOverview';
import { StudentClasses } from './student/StudentClasses';
import { StudentLabs } from './student/StudentLabs';
import { StudentExploreCourses } from './student/StudentExploreCourses';
import { StudentMaterials } from './student/StudentMaterials';
import { StudentExams } from './student/StudentExams';
import { StudentProfile } from './student/StudentProfile';
import { StudentSupport } from './student/StudentSupport';
import { StudentCourseDetail } from './student/StudentCourseDetail';
import {
  LayoutDashboard,
  BookOpen,
  FlaskConical,
  Search,
  FileText,
  ClipboardList,
  User,
  HelpCircle,
} from 'lucide-react';

const menuItems = [
  {
    label: 'Visão Geral',
    path: '/dashboard/aluno',
    icon: <LayoutDashboard className="h-5 w-5" />,
  },
  {
    label: 'Minhas Aulas',
    path: '/dashboard/aluno/minhas-aulas',
    icon: <BookOpen className="h-5 w-5" />,
  },
  {
    label: 'Laboratórios',
    path: '/dashboard/aluno/laboratorios',
    icon: <FlaskConical className="h-5 w-5" />,
  },
  {
    label: 'Materiais de Estudo',
    path: '/dashboard/aluno/materiais',
    icon: <FileText className="h-5 w-5" />,
  },
  {
    label: 'Provas',
    path: '/dashboard/aluno/provas',
    icon: <ClipboardList className="h-5 w-5" />,
  },
  {
    label: 'Explorar Cursos',
    path: '/dashboard/aluno/explorar-cursos',
    icon: <Search className="h-5 w-5" />,
  },
  {
    label: 'Perfil',
    path: '/dashboard/aluno/perfil',
    icon: <User className="h-5 w-5" />,
  },
  {
    label: 'Suporte',
    path: '/dashboard/aluno/suporte',
    icon: <HelpCircle className="h-5 w-5" />,
  },
];

export function StudentDashboardNew() {
  return (
    <DashboardLayout menuItems={menuItems} userRole="aluno">
      <Routes>
        <Route index element={<StudentOverview />} />
        <Route path="minhas-aulas" element={<StudentClasses />} />
        <Route path="aula/:id" element={<StudentCourseDetail />} />
        <Route path="laboratorios" element={<StudentLabs />} />
        <Route path="materiais" element={<StudentMaterials />} />
        <Route path="provas" element={<StudentExams />} />
        <Route path="explorar-cursos" element={<StudentExploreCourses />} />
        <Route path="perfil" element={<StudentProfile />} />
        <Route path="suporte" element={<StudentSupport />} />
        <Route path="*" element={<Navigate to="/dashboard/aluno" replace />} />
      </Routes>
    </DashboardLayout>
  );
}
