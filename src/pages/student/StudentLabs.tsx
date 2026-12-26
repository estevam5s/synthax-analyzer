import React from 'react';
import { InteractiveLearning } from '@/components/InteractiveLearning';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FlaskConical } from 'lucide-react';

export function StudentLabs() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <FlaskConical className="h-8 w-8 text-blue-600" />
          Laboratórios
        </h1>
        <p className="text-gray-600 mt-2">
          Experimente e aprenda com ferramentas interativas de algoritmos e estruturas de dados
        </p>
      </div>

      {/* Labs Content */}
      <Card className="border-none shadow-md">
        <CardHeader>
          <CardTitle>Ferramentas Interativas</CardTitle>
          <CardDescription>
            Ordenação, Complexidade, Estruturas de Dados, Executar Código e Analisador
          </CardDescription>
        </CardHeader>
      </Card>

      {/* Interactive Learning Component */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <InteractiveLearning />
      </div>
    </div>
  );
}
