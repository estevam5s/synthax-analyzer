import React from 'react';
import { MinhasAulas } from '@/components/MinhasAulas';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen } from 'lucide-react';

export function StudentClasses() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <BookOpen className="h-8 w-8 text-blue-600" />
          Minhas Aulas
        </h1>
        <p className="text-gray-600 mt-2">
          Gerencie suas aulas matriculadas e acompanhe seu progresso
        </p>
      </div>

      {/* Classes Content */}
      <Card className="border-none shadow-md">
        <CardHeader>
          <CardTitle>Cursos Matriculados</CardTitle>
          <CardDescription>
            Visualize todos os cursos que você está matriculado e continue de onde parou
          </CardDescription>
        </CardHeader>
        <CardContent>
          <MinhasAulas />
        </CardContent>
      </Card>
    </div>
  );
}
