import React from 'react';
import { ApiKeysManager } from '@/components/ApiKeysManager';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Settings, Key, Info } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

export function ProfessorSettings() {
  return (
    <div className="space-y-6 max-w-5xl">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <Settings className="h-8 w-8 text-blue-600" />
          Configurações
        </h1>
        <p className="text-gray-600 mt-2">
          Gerencie chaves API e configurações da plataforma
        </p>
      </div>

      {/* Info Alert */}
      <Alert className="border-blue-200 bg-blue-50">
        <Info className="h-4 w-4 text-blue-600" />
        <AlertDescription className="text-blue-900">
          As chaves API permitem que alunos se cadastrem na plataforma usando sua chave única.
          Você pode criar, visualizar e deletar chaves conforme necessário.
        </AlertDescription>
      </Alert>

      {/* API Keys Section */}
      <Card className="border-none shadow-md">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Key className="h-5 w-5 text-blue-600" />
            Gerenciar Chaves API
          </CardTitle>
          <CardDescription>
            Crie e gerencie chaves API para cadastro de alunos na plataforma
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ApiKeysManager />
        </CardContent>
      </Card>

      {/* Additional Settings (Future) */}
      <Card className="border-none shadow-md">
        <CardHeader>
          <CardTitle>Configurações Adicionais</CardTitle>
          <CardDescription>Outras configurações da plataforma (Em breve)</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-gray-500">
            <Settings className="h-12 w-12 mx-auto mb-4 text-gray-400" />
            <p>Mais configurações estarão disponíveis em breve</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
