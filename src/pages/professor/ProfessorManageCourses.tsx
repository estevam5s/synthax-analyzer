import React from 'react';
import { GerenciarAulas } from '@/components/GerenciarAulas';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BookMarked } from 'lucide-react';

export function ProfessorManageCourses() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <BookMarked className="h-8 w-8 text-blue-600" />
          Gerenciar Cursos
        </h1>
        <p className="text-gray-600 mt-2">
          Crie, edite e organize todos os cursos da plataforma
        </p>
      </div>

      {/* Courses Management Content */}
      <Card className="border-none shadow-md">
        <CardHeader>
          <CardTitle>Gestão de Cursos</CardTitle>
          <CardDescription>
            CRUD completo: Criar, visualizar, editar e deletar cursos
          </CardDescription>
        </CardHeader>
        <CardContent>
          <GerenciarAulas />
        </CardContent>
      </Card>
    </div>
  );
}
