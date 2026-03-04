import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  PackageMinus, 
  TrendingDown, 
  TrendingUp, 
  AlertTriangle, 
  Plus,
  ArrowDownRight,
  ArrowUpRight
} from "lucide-react";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend
} from 'recharts';

const areaData = [
  { name: 'Seg', valor: 400 },
  { name: 'Ter', valor: 300 },
  { name: 'Qua', valor: 550 },
  { name: 'Qui', valor: 200 },
  { name: 'Sex', valor: 278 },
  { name: 'Sáb', valor: 189 },
  { name: 'Dom', valor: 150 },
];

const barData = [
  { name: 'Hortifruti', perdas: 450 },
  { name: 'Carnes', perdas: 320 },
  { name: 'Padaria', perdas: 150 },
  { name: 'Frios', perdas: 110 },
  { name: 'Bebidas', perdas: 80 },
];

const ultimasPerdas = [
  { id: 1, img: "🥦", categoria: "Hortifruti", motivo: "Vencimento", valor: "R$ 45,90", operador: "Maria S.", data: "Hoje, 14:30" },
  { id: 2, img: "🥩", categoria: "Carnes", motivo: "Avaria", valor: "R$ 120,50", operador: "Carlos A.", data: "Hoje, 11:15" },
  { id: 3, img: "🍞", categoria: "Padaria", motivo: "Queima", valor: "R$ 15,00", operador: "Ana L.", data: "Ontem, 18:45" },
  { id: 4, img: "🧀", categoria: "Frios", motivo: "Vencimento", valor: "R$ 38,20", operador: "Roberto F.", data: "Ontem, 16:20" },
  { id: 5, img: "🧃", categoria: "Bebidas", motivo: "Queda", valor: "R$ 25,00", operador: "Maria S.", data: "12/05, 09:10" },
];

export default function Dashboard() {
  return (
    <div className="flex flex-col gap-6 w-full max-w-7xl mx-auto pb-16">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Dashboard</h1>
          <p className="text-slate-500 mt-1">Visão geral das perdas da sua empresa.</p>
        </div>
        <div className="flex items-center gap-3">
          <Select defaultValue="esta-semana">
            <SelectTrigger className="w-[160px] bg-white">
              <SelectValue placeholder="Período" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="hoje">Hoje</SelectItem>
              <SelectItem value="esta-semana">Esta Semana</SelectItem>
              <SelectItem value="este-mes">Este Mês</SelectItem>
              <SelectItem value="personalizado">Personalizado...</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="shadow-sm border-slate-200">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-slate-600">Total de Perdas</CardTitle>
            <div className="h-8 w-8 bg-blue-50 text-blue-600 rounded-md flex items-center justify-center">
              <PackageMinus size={18} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">124 regs.</div>
            <p className="text-xs text-slate-500 mt-1 flex items-center font-medium">
              <span className="text-red-500 flex items-center mr-1">
                <ArrowUpRight size={14} className="mr-1"/> +12%
              </span>
              vs período anterior
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-slate-200">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-slate-600">Valor Total</CardTitle>
            <div className="h-8 w-8 bg-red-50 text-red-600 rounded-md flex items-center justify-center">
              <TrendingDown size={18} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">R$ 2.450,80</div>
            <p className="text-xs text-slate-500 mt-1 flex items-center font-medium">
              <span className="text-red-500 flex items-center mr-1">
                <ArrowUpRight size={14} className="mr-1"/> +8%
              </span>
              vs período anterior
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-slate-200">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-slate-600">Categoria Crítica</CardTitle>
            <div className="h-8 w-8 bg-orange-50 text-orange-600 rounded-md flex items-center justify-center">
              <AlertTriangle size={18} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">Hortifruti</div>
            <p className="text-xs text-slate-500 mt-1 font-medium">
              Representa 42% do total
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-slate-200">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-slate-600">Prevenção / Meta</CardTitle>
            <div className="h-8 w-8 bg-emerald-50 text-emerald-600 rounded-md flex items-center justify-center">
              <TrendingUp size={18} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">82%</div>
            <Progress value={82} className="h-2 mt-2" />
            <p className="text-xs text-slate-500 mt-1.5 font-medium">
              Da meta mensal atingida
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Alerta Destacado */}
      <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 flex items-start gap-4 shadow-sm">
        <div className="bg-orange-100 text-orange-600 p-2 rounded-full mt-0.5">
          <AlertTriangle size={20} />
        </div>
        <div className="flex-1">
          <h3 className="text-sm font-semibold text-orange-800">Atenção Crítica: Hortifruti</h3>
          <p className="text-sm text-orange-700 mt-1">
            As perdas no setor de Hortifruti ultrapassaram o limite da meta semanal estipulada em 15%.
            Sugerimos revisar as estufas e validar o rodízio de produtos.
          </p>
        </div>
        <Button variant="outline" className="bg-white hover:bg-orange-50 text-orange-700 border-orange-200 shadow-sm shrink-0">
          Ver detalhes
        </Button>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-sm border-slate-200 col-span-1">
          <CardHeader>
            <CardTitle>Perdas ao longo do tempo</CardTitle>
            <CardDescription>Valor em R$ nos últimos 7 dias</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={areaData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorValor" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dx={-10} tickFormatter={(value) => `R$${value}`} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  formatter={(value: number) => [`R$ ${value}`, 'Valor']}
                />
                <Area type="monotone" dataKey="valor" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorValor)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-slate-200 col-span-1">
          <CardHeader>
            <CardTitle>Perdas por Categoria</CardTitle>
            <CardDescription>Valor em R$ acumulado</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
             <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} layout="vertical" margin={{ top: 0, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" />
                <XAxis type="number" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} tickFormatter={(value) => `R$${value}`} />
                <YAxis type="category" dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#475569', fontSize: 12, fontWeight: 500}} />
                <Tooltip 
                  cursor={{fill: '#f1f5f9'}}
                  contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  formatter={(value: number) => [`R$ ${value}`, 'Valor Perdido']}
                />
                <Bar dataKey="perdas" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={24} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Tabela de Últimas Perdas */}
      <Card className="shadow-sm border-slate-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Últimas Perdas Registradas</CardTitle>
            <CardDescription>Acompanhamento em tempo real</CardDescription>
          </div>
          <Button variant="outline" size="sm">Ver histórico completo</Button>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-slate-500 uppercase bg-slate-50 rounded-t-md">
                <tr>
                  <th className="px-4 py-3 font-medium rounded-tl-md">Categoria</th>
                  <th className="px-4 py-3 font-medium">Motivo</th>
                  <th className="px-4 py-3 font-medium">Valor Est.</th>
                  <th className="px-4 py-3 font-medium">Operador</th>
                  <th className="px-4 py-3 font-medium rounded-tr-md">Data/Hora</th>
                </tr>
              </thead>
              <tbody>
                {ultimasPerdas.map((perda, index) => (
                  <tr key={perda.id} className={`border-b border-slate-100 hover:bg-slate-50 transition-colors ${index === ultimasPerdas.length - 1 ? 'border-b-0' : ''}`}>
                    <td className="px-4 py-3 font-medium text-slate-900 flex items-center gap-2">
                      <div className="w-8 h-8 bg-slate-100 rounded flex items-center justify-center text-lg shadow-sm">
                        {perda.img}
                      </div>
                      {perda.categoria}
                    </td>
                    <td className="px-4 py-3 text-slate-600">
                      <Badge variant="secondary" className="bg-slate-100 text-slate-700 font-normal">
                        {perda.motivo}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 font-semibold text-slate-700">{perda.valor}</td>
                    <td className="px-4 py-3 text-slate-600">{perda.operador}</td>
                    <td className="px-4 py-3 text-slate-500">{perda.data}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* FAB - Fixed Action Button for Nova Perda */}
      <Button 
        className="fixed bottom-6 right-6 h-14 px-6 rounded-full shadow-lg shadow-primary/30 text-base flex items-center gap-2 hover:scale-105 transition-transform"
        size="lg"
      >
        <Plus size={24} />
        Nova Perda
      </Button>

    </div>
  );
}