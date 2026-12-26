import { useEffect } from 'react';
import { Briefcase, Code, Users, Rocket, Heart, MapPin, Clock, DollarSign } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Careers = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const positions = [
    {
      title: 'Desenvolvedor Full Stack Sênior',
      department: 'Engenharia',
      location: 'Remoto (Brasil)',
      type: 'Tempo Integral',
      salary: 'R$ 12.000 - R$ 18.000',
      description: 'Procuramos um desenvolvedor experiente em React, Node.js e algoritmos para liderar projetos de plataforma educacional.',
      requirements: ['5+ anos de experiência', 'Domínio de TypeScript', 'Conhecimento profundo de algoritmos', 'Experiência com Supabase ou similares'],
    },
    {
      title: 'Designer de Produto (UI/UX)',
      department: 'Design',
      location: 'Remoto (Brasil)',
      type: 'Tempo Integral',
      salary: 'R$ 8.000 - R$ 12.000',
      description: 'Crie experiências educacionais incríveis que ajudam desenvolvedores a aprender algoritmos de forma intuitiva.',
      requirements: ['3+ anos de experiência', 'Portfólio demonstrando UX educacional', 'Figma avançado', 'Conhecimento de design systems'],
    },
    {
      title: 'Criador de Conteúdo Educacional',
      department: 'Educação',
      location: 'Remoto',
      type: 'Freelancer/PJ',
      salary: 'R$ 5.000 - R$ 8.000',
      description: 'Desenvolva conteúdo educacional sobre algoritmos, estruturas de dados e complexidade computacional.',
      requirements: ['Formação em Ciência da Computação', 'Experiência docente', 'Excelente comunicação escrita', 'Paixão por ensinar'],
    },
  ];

  const benefits = [
    { icon: Rocket, title: 'Trabalho Remoto', desc: '100% flexível, de qualquer lugar' },
    { icon: Clock, title: 'Horário Flexível', desc: 'Balance vida pessoal e profissional' },
    { icon: DollarSign, title: 'Salário Competitivo', desc: 'Acima da média do mercado' },
    { icon: Code, title: 'Equipamento', desc: 'Notebook + setup home office' },
    { icon: Heart, title: 'Saúde', desc: 'Plano de saúde e odontológico' },
    { icon: Users, title: 'Crescimento', desc: 'Treinamentos e conferências' },
  ];

  const values = [
    { title: 'Educação de Qualidade', desc: 'Acreditamos que todos merecem acesso a educação tech de alta qualidade' },
    { title: 'Inovação Constante', desc: 'Sempre buscando novas formas de ensinar e aprender' },
    { title: 'Colaboração', desc: 'Trabalhamos juntos, compartilhamos conhecimento' },
    { title: 'Transparência', desc: 'Comunicação aberta e honesta em todos os níveis' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      {/* Hero */}
      <section className="py-20 bg-gradient-to-r from-primary/10 to-accent/10">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 rounded-full mb-6">
            <Briefcase className="w-10 h-10 text-primary" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Junte-se à nossa missão
          </h1>
          <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
            Ajude-nos a transformar a forma como desenvolvedores aprendem algoritmos e estruturas de dados. Estamos construindo o futuro da educação tech.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button size="lg" className="gap-2">
              <Briefcase size={18} />
              Ver Vagas Abertas
            </Button>
            <Button size="lg" variant="outline">
              Nossa Cultura
            </Button>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Nossos Valores</h2>
            <p className="text-muted-foreground text-lg">O que nos guia todos os dias</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div key={index} className="bg-card p-6 rounded-xl shadow-sm border hover:shadow-md transition-shadow">
                <h3 className="font-bold text-lg mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefícios */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Benefícios</h2>
            <p className="text-muted-foreground text-lg">Cuidamos bem de quem cuida da nossa missão</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-card p-6 rounded-xl shadow-sm border">
                <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <benefit.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-bold text-lg mb-2">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vagas */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Vagas Abertas</h2>
            <p className="text-muted-foreground text-lg">Encontre a posição perfeita para você</p>
          </div>
          <div className="space-y-6">
            {positions.map((position, index) => (
              <div key={index} className="bg-card p-8 rounded-xl shadow-md border hover:border-primary transition-colors">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-2xl font-bold mb-2">{position.title}</h3>
                    <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Briefcase size={14} />
                        {position.department}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin size={14} />
                        {position.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock size={14} />
                        {position.type}
                      </span>
                      <span className="flex items-center gap-1 text-primary font-semibold">
                        <DollarSign size={14} />
                        {position.salary}
                      </span>
                    </div>
                  </div>
                  <Button>Candidatar-se</Button>
                </div>
                <p className="text-muted-foreground mb-4">{position.description}</p>
                <div>
                  <h4 className="font-semibold mb-2">Requisitos:</h4>
                  <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                    {position.requirements.map((req, i) => (
                      <li key={i}>{req}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-primary/10 to-accent/10">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Não encontrou a vaga ideal?
          </h2>
          <p className="text-muted-foreground text-lg mb-8">
            Envie seu currículo para nosso banco de talentos. Entraremos em contato quando surgir uma oportunidade que combine com seu perfil.
          </p>
          <Button size="lg" variant="outline">
            Enviar Currículo
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Careers;
