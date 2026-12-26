import { Code } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function API() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
            <Code className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-4xl font-bold tracking-tight">API AlgoMaster</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Integre análise de complexidade algorítmica em suas aplicações.
          </p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Documentação da API</CardTitle>
            <CardDescription>RESTful API para análise de algoritmos</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">API em desenvolvimento</p>
              <Button>Ver Documentação</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
