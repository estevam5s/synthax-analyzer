import { FolderGit2, Star, GitFork, Code, Users, TrendingUp, Award, ExternalLink } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

export default function CommunityProjects() {
  const stats = [
    { icon: FolderGit2, label: "Projetos", value: "156", color: "text-blue-500" },
    { icon: Users, label: "Colaboradores", value: "892", color: "text-green-500" },
    { icon: Star, label: "Stars Total", value: "12.5k", color: "text-yellow-500" },
    { icon: GitFork, label: "Forks", value: "3.2k", color: "text-purple-500" },
  ];

  const projects = [
    {
      id: 1,
      title: "AlgoVisualizer Pro",
      description: "Ferramenta de visualização de algoritmos em tempo real com suporte para 50+ algoritmos",
      author: "Ana Silva",
      stars: 1234,
      forks: 234,
      contributors: 12,
      language: "TypeScript",
      tags: ["Visualização", "Educacional", "React"],
      thumbnail: "🎨",
    },
    {
      id: 2,
      title: "DataStructures.js",
      description: "Biblioteca completa de estruturas de dados implementadas em JavaScript moderno",
      author: "Carlos Santos",
      stars: 892,
      forks: 156,
      contributors: 8,
      language: "JavaScript",
      tags: ["Biblioteca", "ES6+", "NPM"],
      thumbnail: "📚",
    },
    {
      id: 3,
      title: "Interview Prep Kit",
      description: "200+ problemas de algoritmos com soluções e explicações detalhadas",
      author: "Maria Oliveira",
      stars: 2341,
      forks: 567,
      contributors: 24,
      language: "Python",
      tags: ["Entrevistas", "LeetCode", "Educacional"],
      thumbnail: "💼",
    },
    {
      id: 4,
      title: "Complexity Analyzer",
      description: "Analise automaticamente a complexidade de tempo e espaço do seu código",
      author: "João Pereira",
      stars: 543,
      forks: 89,
      contributors: 5,
      language: "TypeScript",
      tags: ["Análise", "Big O", "CLI"],
      thumbnail: "📊",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted/20">
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-6 mb-12">
            <Badge variant="outline" className="px-4 py-1.5 mb-4">
              <FolderGit2 className="h-3 w-3 mr-2 inline" />
              Open Source e Colaboração
            </Badge>

            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary via-green-500 to-emerald-500 bg-clip-text text-transparent">
              Projetos da Comunidade
            </h1>

            <p className="text-xl text-muted-foreground dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Explore, contribua e colabore em projetos open source criados pela comunidade de estudantes de algoritmos.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {stats.map((stat, index) => (
              <Card key={index} className="border-primary/20 hover:border-primary/40 transition-all hover:shadow-lg hover:-translate-y-1">
                <CardContent className="p-6 text-center">
                  <stat.icon className={`h-8 w-8 mx-auto mb-3 ${stat.color}`} />
                  <div className="text-2xl font-bold mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <Card key={project.id} className="group hover:shadow-xl transition-all hover:-translate-y-1">
                <CardContent className="p-6">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-20 h-20 bg-gradient-to-br from-primary/20 to-green-500/20 rounded-lg flex items-center justify-center text-4xl group-hover:scale-110 transition-transform">
                        {project.thumbnail}
                      </div>
                    </div>

                    <div className="flex-1 space-y-3">
                      <div>
                        <h3 className="text-lg font-semibold group-hover:text-primary transition-colors mb-2">
                          {project.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mb-3">
                          {project.description}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline">{project.language}</Badge>
                        {project.tags.map((tag, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>

                      <div className="flex items-center gap-4 text-sm text-muted-foreground pt-3 border-t">
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                          <span>{project.stars}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <GitFork className="h-4 w-4" />
                          <span>{project.forks}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="h-4 w-4" />
                          <span>{project.contributors}</span>
                        </div>
                      </div>

                      <div className="text-sm text-muted-foreground">
                        Por {project.author}
                      </div>

                      <div className="flex gap-2 pt-2">
                        <Button
                          className="flex-1 gap-2"
                          onClick={() => toast.success(`Abrindo: ${project.title}`)}
                        >
                          <ExternalLink className="h-4 w-4" />
                          Ver Projeto
                        </Button>
                        <Button variant="outline" className="gap-2">
                          <Star className="h-4 w-4" />
                          Star
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16 border-t">
        <Card className="max-w-4xl mx-auto bg-gradient-to-br from-primary/10 to-green-500/10 border-primary/20">
          <CardContent className="p-12 text-center space-y-6">
            <Award className="h-16 w-16 mx-auto text-primary" />
            <h2 className="text-3xl font-bold">Publique Seu Projeto</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Compartilhe suas criações com a comunidade e ganhe reconhecimento pelos seus projetos!
            </p>
            <Button size="lg" className="gap-2">
              <FolderGit2 className="h-5 w-5" />
              Adicionar Projeto
            </Button>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
