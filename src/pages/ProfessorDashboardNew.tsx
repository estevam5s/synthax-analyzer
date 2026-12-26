import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { ProfessorOverview } from './professor/ProfessorOverview';
import { ProfessorStudents } from './professor/ProfessorStudents';
import { ProfessorReports } from './professor/ProfessorReports';
import { ProfessorSettings } from './professor/ProfessorSettings';
import { ProfessorClasses } from './professor/ProfessorClasses';
import { ProfessorManageCourses } from './professor/ProfessorManageCourses';
import { ProfessorMaterials } from './professor/ProfessorMaterials';
import { ProfessorExams } from './professor/ProfessorExams';
import { ProfessorEvaluations } from './professor/ProfessorEvaluations';
import { ProfessorProfile } from './professor/ProfessorProfile';
import { ProfessorSupport } from './professor/ProfessorSupport';
import { ProfessorPlan } from './professor/ProfessorPlan';
import {
  LayoutDashboard,
  Users,
  BarChart3,
  Settings,
  GraduationCap,
  BookMarked,
  FileText,
  ClipboardList,
  Star,
  User,
  HelpCircle,
  CreditCard,
} from 'lucide-react';

const menuItems = [
  {
    label: 'Visão Geral',
    path: '/dashboard',
    icon: <LayoutDashboard className="h-5 w-5" />,
  },
  {
    label: 'Meu Plano',
    path: '/dashboard/meu-plano',
    icon: <CreditCard className="h-5 w-5" />,
  },
  {
    label: 'Alunos',
    path: '/dashboard/alunos',
    icon: <Users className="h-5 w-5" />,
  },
  {
    label: 'Relatórios',
    path: '/dashboard/relatorios',
    icon: <BarChart3 className="h-5 w-5" />,
  },
  {
    label: 'Configurações',
    path: '/dashboard/configuracoes',
    icon: <Settings className="h-5 w-5" />,
  },
  {
    label: 'Minhas Turmas',
    path: '/dashboard/minhas-turmas',
    icon: <GraduationCap className="h-5 w-5" />,
  },
  {
    label: 'Gerenciar Cursos',
    path: '/dashboard/gerenciar-cursos',
    icon: <BookMarked className="h-5 w-5" />,
  },
  {
    label: 'Materiais de Estudo',
    path: '/dashboard/materiais',
    icon: <FileText className="h-5 w-5" />,
  },
  {
    label: 'Provas',
    path: '/dashboard/provas',
    icon: <ClipboardList className="h-5 w-5" />,
  },
  {
    label: 'Avaliações',
    path: '/dashboard/avaliacoes',
    icon: <Star className="h-5 w-5" />,
  },
  {
    label: 'Perfil',
    path: '/dashboard/perfil',
    icon: <User className="h-5 w-5" />,
  },
  {
    label: 'Suporte',
    path: '/dashboard/suporte',
    icon: <HelpCircle className="h-5 w-5" />,
  },
];

export function ProfessorDashboardNew() {
  return (
    <DashboardLayout menuItems={menuItems} userRole="admin">
      <Routes>
        <Route index element={<ProfessorOverview />} />
        <Route path="meu-plano" element={<ProfessorPlan />} />
        <Route path="alunos" element={<ProfessorStudents />} />
        <Route path="relatorios" element={<ProfessorReports />} />
        <Route path="configuracoes" element={<ProfessorSettings />} />
        <Route path="minhas-turmas" element={<ProfessorClasses />} />
        <Route path="gerenciar-cursos" element={<ProfessorManageCourses />} />
        <Route path="materiais" element={<ProfessorMaterials />} />
        <Route path="provas" element={<ProfessorExams />} />
        <Route path="avaliacoes" element={<ProfessorEvaluations />} />
        <Route path="perfil" element={<ProfessorProfile />} />
        <Route path="suporte" element={<ProfessorSupport />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </DashboardLayout>
  );
}
