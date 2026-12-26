import React from 'react';
import { GerenciarAlunos } from '@/components/GerenciarAlunos';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Users } from 'lucide-react';

export function ProfessorStudents() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <Users className="h-8 w-8 text-blue-600" />
          Gerenciar Alunos
        </h1>
        <p className="text-gray-600 mt-2">
          Visualize, gerencie e acompanhe o desempenho dos seus alunos
        </p>
      </div>

      {/* Students Content */}
      <Card className="border-none shadow-md">
        <CardHeader>
          <CardTitle>Lista de Alunos</CardTitle>
          <CardDescription>
            Gerencie todos os alunos matriculados na plataforma
          </CardDescription>
        </CardHeader>
        <CardContent>
          <GerenciarAlunos />
        </CardContent>
      </Card>
    </div>
  );
}
