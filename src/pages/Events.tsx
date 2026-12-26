import { Calendar, Users, Clock, MapPin, Video, Award, Bell } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

export default function Events() {
  const stats = [
    { icon: Calendar, label: "Eventos", value: "24", color: "text-blue-500" },
    { icon: Users, label: "Participantes", value: "1.8k", color: "text-green-500" },
    { icon: Video, label: "Online", value: "18", color: "text-purple-500" },
    { icon: MapPin, label: "Presenciais", value: "6", color: "text-orange-500" },
  ];

  const events = [
    {
      id: 1,
      title: "Workshop: Algoritmos de Grafos Avançados",
      date: "15 Dez 2024",
      time: "19:00 - 21:00",
      type: "Online",
      participants: 245,
      speaker: "Dr. Ana Silva",
      status: "upcoming",
      thumbnail: "🎓",
    },
    {
      id: 2,
      title: "Hackathon de Algoritmos",
      date: "20 Dez 2024",
      time: "09:00 - 18:00",
      type: "Presencial",
      participants: 89,
      speaker: "AlgoMaster Team",
      status: "upcoming",
      thumbnail: "💻",
    },
    {
      id: 3,
      title: "Webinar: Preparação para Entrevistas Técnicas",
      date: "10 Dez 2024",
      time: "20:00 - 21:30",
      type: "Online",
      participants: 432,
      speaker: "Carlos Santos",
      status: "past",
      thumbnail: "🎯",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted/20">
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-6 mb-12">
            <Badge variant="outline" className="px-4 py-1.5 mb-4">
              <Calendar className="h-3 w-3 mr-2 inline" />
              Workshops, Webinars e Conferências
            </Badge>

            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary via-blue-500 to-cyan-500 bg-clip-text text-transparent">
              Eventos e Workshops
            </h1>

            <p className="text-xl text-muted-foreground dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Participe de eventos ao vivo, workshops práticos e webinars com especialistas da indústria.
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
            {events.map((event) => (
              <Card key={event.id} className={`group hover:shadow-xl transition-all hover:-translate-y-1 ${event.status === 'past' ? 'opacity-70' : ''}`}>
                <CardContent className="p-6">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-20 h-20 bg-gradient-to-br from-primary/20 to-blue-500/20 rounded-lg flex items-center justify-center text-4xl group-hover:scale-110 transition-transform">
                        {event.thumbnail}
                      </div>
                    </div>

                    <div className="flex-1 space-y-3">
                      <div>
                        <h3 className="text-lg font-semibold group-hover:text-primary transition-colors mb-2">
                          {event.title}
                        </h3>
                        <div className="flex flex-wrap gap-2 mb-3">
                          <Badge variant={event.type === "Online" ? "default" : "secondary"}>
                            {event.type === "Online" ? <Video className="h-3 w-3 mr-1" /> : <MapPin className="h-3 w-3 mr-1" />}
                            {event.type}
                          </Badge>
                          {event.status === 'past' && (
                            <Badge variant="outline">Encerrado</Badge>
                          )}
                        </div>
                      </div>

                      <div className="space-y-2 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4" />
                          <span>{event.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4" />
                          <span>{event.time}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="h-4 w-4" />
                          <span>{event.participants} participantes</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Award className="h-4 w-4" />
                          <span>Com {event.speaker}</span>
                        </div>
                      </div>

                      <Button
                        className="w-full gap-2 mt-4"
                        disabled={event.status === 'past'}
                        onClick={() => toast.success(`Inscrito em: ${event.title}`)}
                      >
                        {event.status === 'past' ? 'Evento Encerrado' : (
                          <>
                            <Bell className="h-4 w-4" />
                            Inscrever-se
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16 border-t">
        <Card className="max-w-4xl mx-auto bg-gradient-to-br from-primary/10 to-blue-500/10 border-primary/20">
          <CardContent className="p-12 text-center space-y-6">
            <Calendar className="h-16 w-16 mx-auto text-primary" />
            <h2 className="text-3xl font-bold">Organize Seu Próprio Evento</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Compartilhe conhecimento organizando workshops e webinars para a comunidade!
            </p>
            <Button size="lg" className="gap-2">
              <Calendar className="h-5 w-5" />
              Criar Evento
            </Button>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
