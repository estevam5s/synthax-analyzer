import { useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Mail, Sparkles, MessageSquare, Users, Briefcase, Clock, CheckCircle2, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Contact = () => {
  useEffect(() => {
    document.title = "Contato — AlgoMaster";
    const meta = document.querySelector('meta[name="description"]') || document.createElement("meta");
    meta.setAttribute("name", "description");
    meta.setAttribute("content", "Entre em contato com o AlgoMaster para suporte, parcerias ou dúvidas sobre cursos e planos.");
    if (!document.querySelector('meta[name="description"]')) document.head.appendChild(meta);
  }, []);

  const contactMethods = [
    {
      icon: Mail,
      title: "Email Geral",
      description: "Para dúvidas, sugestões e informações",
      contact: "hello@algomaster.com",
      link: "mailto:hello@algomaster.com"
    },
    {
      icon: MessageSquare,
      title: "Suporte Técnico",
      description: "Ajuda com problemas técnicos e acesso",
      contact: "support@algomaster.com",
      link: "mailto:support@algomaster.com"
    },
    {
      icon: Briefcase,
      title: "Parcerias",
      description: "Propostas comerciais e acadêmicas",
      contact: "partnerships@algomaster.com",
      link: "mailto:partnerships@algomaster.com"
    }
  ];

  const faqs = [
    {
      question: "Qual o tempo de resposta?",
      answer: "Nosso suporte técnico responde em até 48h úteis. Assinantes do plano All Access têm prioridade."
    },
    {
      question: "Como funciona o suporte prioritário?",
      answer: "Assinantes do plano All Access recebem respostas em até 24h e acesso a canais exclusivos de atendimento."
    },
    {
      question: "Fazem parcerias com instituições?",
      answer: "Sim! Estamos abertos a parcerias acadêmicas e corporativas. Entre em contato detalhando sua proposta."
    }
  ];

  const features = [
    "Suporte em português",
    "Equipe especializada",
    "Respostas detalhadas",
    "Acompanhamento de tickets"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-secondary/20 to-background">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
            <Sparkles className="h-4 w-4" />
            <span className="text-sm font-medium">Contato</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            Estamos Aqui para Ajudar
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Entre em contato conosco para tirar dúvidas, obter suporte técnico ou discutir
            parcerias acadêmicas e corporativas.
          </p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {contactMethods.map((method, index) => (
            <Card key={index} className="border-primary/20 hover:border-primary/40 transition-all hover:shadow-lg group">
              <CardHeader className="text-center">
                <method.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle className="text-xl">{method.title}</CardTitle>
                <CardDescription className="text-base">
                  {method.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <a
                  href={method.link}
                  className="text-primary font-semibold hover:underline"
                >
                  {method.contact}
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Info Cards */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Support Card */}
          <Card className="border-primary/20">
            <CardHeader>
              <div className="flex items-center gap-3 mb-4">
                <Clock className="h-8 w-8 text-primary" />
                <CardTitle className="text-2xl">Suporte Técnico</CardTitle>
              </div>
              <CardDescription className="text-base">
                Nossa equipe está pronta para ajudar você com qualquer dificuldade
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
              <div className="pt-4">
                <p className="text-sm text-muted-foreground">
                  Para casos prioritários, assinantes do plano All Access podem utilizar
                  o canal exclusivo: <strong className="text-primary">support-all@algomaster.com</strong>
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Partnerships Card */}
          <Card className="border-accent/20">
            <CardHeader>
              <div className="flex items-center gap-3 mb-4">
                <Users className="h-8 w-8 text-accent" />
                <CardTitle className="text-2xl">Parcerias</CardTitle>
              </div>
              <CardDescription className="text-base">
                Colaborações acadêmicas e corporativas
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                Estamos abertos a parcerias com:
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0" />
                  <span>Universidades e instituições de ensino</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0" />
                  <span>Empresas de tecnologia</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0" />
                  <span>Bootcamps e cursos preparatórios</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0" />
                  <span>Criadores de conteúdo educacional</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="container mx-auto px-4 py-20 bg-secondary/30 rounded-3xl my-20">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Perguntas Frequentes</h2>
            <p className="text-muted-foreground text-lg">Respostas rápidas para dúvidas comuns</p>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <Card key={index} className="border-accent/20">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-2">{faq.question}</h3>
                  <p className="text-muted-foreground">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Location & Hours */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <Card className="border-primary/20">
            <CardHeader>
              <MapPin className="h-8 w-8 text-primary mb-4" />
              <CardTitle>Localização</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                São Paulo, Brasil<br />
                Atendimento 100% remoto
              </p>
            </CardContent>
          </Card>

          <Card className="border-primary/20">
            <CardHeader>
              <Clock className="h-8 w-8 text-primary mb-4" />
              <CardTitle>Horário de Atendimento</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Segunda a Sexta: 9h às 18h (BRT)<br />
                Finais de semana: Suporte por email
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <Card className="bg-gradient-to-r from-primary to-accent text-primary-foreground border-0">
          <CardContent className="p-12 text-center">
            <Mail className="h-16 w-16 mx-auto mb-6 opacity-90" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Precisa de Ajuda Imediata?
            </h2>
            <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
              Nossa equipe está pronta para responder suas dúvidas e ajudar você a ter
              a melhor experiência possível com o AlgoMaster.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="mailto:hello@algomaster.com">
                <Button size="lg" variant="secondary" className="gap-2">
                  <Mail className="h-5 w-5" />
                  Enviar Email
                </Button>
              </a>
              <Link to="/sobre">
                <Button size="lg" variant="outline" className="gap-2 bg-transparent border-primary-foreground/20 hover:bg-primary-foreground/10 text-primary-foreground">
                  Saiba Mais
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
};

export default Contact;
