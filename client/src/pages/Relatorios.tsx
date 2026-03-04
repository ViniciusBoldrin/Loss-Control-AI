import { 
  FileText, 
  Calendar, 
  PieChart, 
  TrendingUp, 
  AlertTriangle, 
  Users, 
  MapPin,
  Download,
  Filter
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const reportTypes = [
  { id: 'periodo', title: 'Perdas por Período', desc: 'Análise temporal diária, semanal ou mensal.', icon: Calendar, color: 'text-blue-600', bg: 'bg-blue-50' },
  { id: 'categoria', title: 'Por Categoria', desc: 'Volume e valor perdidos por tipo de produto.', icon: PieChart, color: 'text-indigo-600', bg: 'bg-indigo-50' },
  { id: 'motivo', title: 'Por Motivo', desc: 'Principais causas de perdas registradas.', icon: AlertTriangle, color: 'text-orange-600', bg: 'bg-orange-50' },
  { id: 'setor', title: 'Por Setor/Área', desc: 'Comparativo entre diferentes áreas da loja.', icon: MapPin, color: 'text-teal-600', bg: 'bg-teal-50' },
  { id: 'operador', title: 'Por Operador', desc: 'Registros detalhados por funcionário.', icon: Users, color: 'text-purple-600', bg: 'bg-purple-50' },
  { id: 'tendencias', title: 'Tendências e Metas', desc: 'Previsões e acompanhamento de metas.', icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-50' },
];

export default function Relatorios() {
  return (
    <div className="flex flex-col gap-6 w-full max-w-7xl mx-auto pb-12">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Relatórios</h1>
          <p className="text-slate-500 mt-1">Extraia dados detalhados para tomada de decisão.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="bg-white">
            <Filter className="mr-2 h-4 w-4" />
            Filtros Globais
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {reportTypes.map((report) => {
          const Icon = report.icon;
          return (
            <Card key={report.id} className="hover:border-primary/50 hover:shadow-md transition-all cursor-pointer group">
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-2 ${report.bg} ${report.color}`}>
                    <Icon size={24} />
                  </div>
                  <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <Download size={18} className="text-slate-400 hover:text-primary" />
                  </Button>
                </div>
                <CardTitle className="text-lg">{report.title}</CardTitle>
                <CardDescription className="text-sm mt-1">{report.desc}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="secondary" className="w-full bg-slate-50 text-slate-700 hover:bg-slate-100 hover:text-slate-900">
                  <FileText className="mr-2 h-4 w-4" />
                  Gerar Relatório
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="mt-8 bg-slate-50 border border-slate-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-2">Relatórios Agendados</h3>
        <p className="text-slate-600 mb-4 text-sm">Configure o envio automático de relatórios para o seu e-mail ou da sua equipe.</p>
        <Button variant="outline" className="bg-white">Configurar Novo Agendamento</Button>
      </div>
    </div>
  );
}