import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  HelpCircle,
  Mail,
  MessageSquare,
  BookOpen,
  Send,
  Loader2,
} from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '@/contexts/AuthContext';

export function ProfessorSupport() {
  const { profile } = useAuth();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    subject: '',
    message: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.subject.trim() || !formData.message.trim()) {
      toast.error('Por favor, preencha todos os campos');
      return;
    }

    try {
      setLoading(true);

      // Simular envio (integrar com sistema de tickets/email futuramente)
      await new Promise(resolve => setTimeout(resolve, 1500));

      toast.success('Mensagem enviada com sucesso! Entraremos em contato em breve.');
      setFormData({ subject: '', message: '' });
    } catch (error) {
      console.error('Erro ao enviar mensagem:', error);
      toast.error('Erro ao enviar mensagem. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  const faqs = [
    {
      question: 'Como criar uma nova turma/curso?',
      answer: 'Para criar um novo curso, acesse "Gerenciar Cursos" no menu lateral e clique em "Criar Nova Aula". Preencha as informações como título, descrição, nível de dificuldade, duração estimada e conteúdo.',
    },
    {
      question: 'Como gerenciar chaves API para cadastro de alunos?',
      answer: 'Acesse "Configurações" no menu lateral. Lá você encontrará a seção "Gerenciar Chaves API" onde pode criar, visualizar e deletar chaves. Compartilhe essas chaves com os alunos para que eles possam se cadastrar.',
    },
    {
      question: 'Como visualizar o progresso dos alunos?',
      answer: 'Você pode visualizar o progresso individual dos alunos em "Alunos" ou ver análises gerais em "Relatórios". Ambas as seções fornecem métricas detalhadas de desempenho.',
    },
    {
      question: 'Como exportar relatórios?',
      answer: 'Na seção "Relatórios", você encontrará opções para exportar dados em diversos formatos (PDF, Excel, JSON). Selecione o formato desejado e clique no botão de exportação correspondente.',
    },
    {
      question: 'Como editar ou deletar um curso existente?',
      answer: 'Acesse "Gerenciar Cursos", encontre o curso desejado e use os botões de ação para editar ou deletar. Lembre-se que deletar um curso pode afetar alunos matriculados.',
    },
    {
      question: 'Como ativar ou desativar um curso?',
      answer: 'Em "Gerenciar Cursos", cada curso tem um campo de status "Ativo". Você pode alternar esse status para controlar a visibilidade do curso para novos alunos.',
    },
    {
      question: 'Como visualizar as avaliações dos cursos?',
      answer: 'Acesse "Avaliações" no menu lateral para ver todas as avaliações deixadas pelos alunos, incluindo notas e comentários detalhados.',
    },
    {
      question: 'Posso ter múltiplos professores na plataforma?',
      answer: 'Atualmente, a plataforma suporta um professor administrador por instância. Para adicionar mais professores, entre em contato com o suporte técnico.',
    },
  ];

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <HelpCircle className="h-8 w-8 text-blue-600" />
          Suporte
        </h1>
        <p className="text-gray-600 mt-2">
          Encontre respostas para suas dúvidas ou entre em contato conosco
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Contact Cards */}
        <Card className="border-none shadow-md hover:shadow-lg transition-shadow">
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="mx-auto w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Mail className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Email</h3>
              <p className="text-sm text-gray-600 mb-4">
                Resposta em até 24h
              </p>
              <Button
                variant="outline"
                size="sm"
                className="border-blue-200 text-blue-600 hover:bg-blue-50"
                onClick={() => window.location.href = 'mailto:suporte@synthaxpathfinder.com'}
              >
                Enviar Email
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-md hover:shadow-lg transition-shadow">
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="mx-auto w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <MessageSquare className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Chat ao Vivo</h3>
              <p className="text-sm text-gray-600 mb-4">
                Disponível 9h-18h
              </p>
              <Button
                variant="outline"
                size="sm"
                className="border-green-200 text-green-600 hover:bg-green-50"
                disabled
              >
                Em Breve
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-md hover:shadow-lg transition-shadow">
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="mx-auto w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <BookOpen className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Documentação</h3>
              <p className="text-sm text-gray-600 mb-4">
                Guias e tutoriais
              </p>
              <Button
                variant="outline"
                size="sm"
                className="border-purple-200 text-purple-600 hover:bg-purple-50"
                onClick={() => window.open('/docs', '_blank')}
              >
                Acessar Docs
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Contact Form */}
      <Card className="border-none shadow-md">
        <CardHeader>
          <CardTitle>Envie uma Mensagem</CardTitle>
          <CardDescription>
            Preencha o formulário abaixo e entraremos em contato em breve
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="subject">Assunto</Label>
              <Input
                id="subject"
                type="text"
                placeholder="Qual é o assunto da sua mensagem?"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">Mensagem</Label>
              <Textarea
                id="message"
                placeholder="Descreva sua dúvida ou problema em detalhes..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={6}
                required
              />
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-blue-800">
                <strong>Nota:</strong> Responderemos para o email cadastrado: {profile?.email}
              </p>
            </div>

            <div className="flex justify-end">
              <Button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Enviando...
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4" />
                    Enviar Mensagem
                  </>
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* FAQ Section */}
      <Card className="border-none shadow-md">
        <CardHeader>
          <CardTitle>Perguntas Frequentes (FAQ)</CardTitle>
          <CardDescription>
            Respostas rápidas para as dúvidas mais comuns de professores
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left hover:text-blue-600">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>
    </div>
  );
}
