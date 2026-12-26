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

export function StudentSupport() {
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
      question: 'Como me matricular em um curso?',
      answer: 'Para se matricular em um curso, acesse a seção "Explorar Cursos", encontre o curso desejado e clique no botão "Matricular-se". O curso aparecerá imediatamente em "Minhas Aulas".',
    },
    {
      question: 'Como acompanho meu progresso?',
      answer: 'Você pode acompanhar seu progresso na página "Visão Geral" ou em "Minhas Aulas". Cada curso mostra uma barra de progresso indicando quanto já foi concluído.',
    },
    {
      question: 'Posso cancelar minha matrícula em um curso?',
      answer: 'Sim, você pode cancelar sua matrícula a qualquer momento em "Minhas Aulas". Seu progresso será mantido caso deseje retornar ao curso posteriormente.',
    },
    {
      question: 'Como usar os laboratórios interativos?',
      answer: 'Acesse a seção "Laboratórios" no menu lateral. Lá você encontrará ferramentas para visualizar ordenação, comparar complexidade, explorar estruturas de dados e muito mais.',
    },
    {
      question: 'Como avaliar um curso?',
      answer: 'Após concluir um curso ou progredir significativamente nele, você pode avaliá-lo em "Minhas Aulas" clicando no botão de avaliação ao lado do curso.',
    },
    {
      question: 'O que fazer se esquecer minha senha?',
      answer: 'Na tela de login, clique em "Esqueci minha senha" e siga as instruções para redefinir sua senha via email.',
    },
    {
      question: 'Como atualizar minhas informações pessoais?',
      answer: 'Acesse a seção "Perfil" no menu lateral onde você pode atualizar seu nome, foto de perfil e informações do curso.',
    },
    {
      question: 'Os certificados estão disponíveis?',
      answer: 'Certificados de conclusão serão disponibilizados em breve para cursos concluídos com aprovação.',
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
            Respostas rápidas para as dúvidas mais comuns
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
