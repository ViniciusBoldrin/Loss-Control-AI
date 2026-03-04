import { useState } from "react";
import { 
  Search, 
  Filter, 
  Plus, 
  MoreHorizontal, 
  FileDown, 
  CalendarIcon,
  UploadCloud,
  CheckCircle2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
  SheetClose
} from "@/components/ui/sheet";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

// Mock Data
const perdasData = [
  { id: "1024", foto: "🥦", categoria: "Hortifruti", motivo: "Vencimento", setor: "Loja", qtde: "5 kg", valor: "R$ 45,90", operador: "Maria S.", data: "15/05/2024 14:30" },
  { id: "1023", foto: "🥩", categoria: "Carnes", motivo: "Avaria", setor: "Açougue", qtde: "2.5 kg", valor: "R$ 120,50", operador: "Carlos A.", data: "15/05/2024 11:15" },
  { id: "1022", foto: "🍞", categoria: "Padaria", motivo: "Queima", setor: "Padaria", qtde: "10 un", valor: "R$ 15,00", operador: "Ana L.", data: "14/05/2024 18:45" },
  { id: "1021", foto: "🧀", categoria: "Frios", motivo: "Vencimento", setor: "Estoque", qtde: "1.2 kg", valor: "R$ 38,20", operador: "Roberto F.", data: "14/05/2024 16:20" },
  { id: "1020", foto: "🧃", categoria: "Bebidas", motivo: "Queda", setor: "Loja", qtde: "5 un", valor: "R$ 25,00", operador: "Maria S.", data: "12/05/2024 09:10" },
  { id: "1019", foto: "🍎", categoria: "Hortifruti", motivo: "Avaria", setor: "Recepção", qtde: "1 cx", valor: "R$ 60,00", operador: "João D.", data: "12/05/2024 08:05" },
  { id: "1018", foto: "🐟", categoria: "Carnes", motivo: "Vencimento", setor: "Açougue", qtde: "3 kg", valor: "R$ 85,00", operador: "Carlos A.", data: "11/05/2024 17:30" },
];

export default function Perdas() {
  const [isNovaPerdaOpen, setIsNovaPerdaOpen] = useState(false);
  const [isFiltrosOpen, setIsFiltrosOpen] = useState(false);

  return (
    <div className="flex flex-col gap-6 w-full max-w-7xl mx-auto pb-12">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Registro de Perdas</h1>
          <p className="text-slate-500 mt-1">Gerencie e visualize todas as perdas registradas na loja.</p>
        </div>
        
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <Button variant="outline" className="hidden sm:flex bg-white">
            <FileDown className="mr-2 h-4 w-4" />
            Exportar
          </Button>
          <Button onClick={() => setIsNovaPerdaOpen(true)} className="w-full sm:w-auto shadow-sm">
            <Plus className="mr-2 h-4 w-4" />
            Nova Perda
          </Button>
        </div>
      </div>

      {/* Toolbar (Search & Filters) */}
      <div className="flex flex-col sm:flex-row gap-3 bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input 
            placeholder="Buscar por ID, operador ou observação..." 
            className="pl-9 bg-slate-50 border-slate-200"
          />
        </div>
        <div className="flex items-center gap-3">
          <Select defaultValue="todos">
            <SelectTrigger className="w-[150px] bg-slate-50 border-slate-200">
              <SelectValue placeholder="Categoria" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Todas Categorias</SelectItem>
              <SelectItem value="hortifruti">Hortifruti</SelectItem>
              <SelectItem value="carnes">Carnes</SelectItem>
              <SelectItem value="padaria">Padaria</SelectItem>
            </SelectContent>
          </Select>
          
          <Button variant="outline" onClick={() => setIsFiltrosOpen(true)} className="bg-slate-50 border-slate-200 text-slate-700">
            <Filter className="mr-2 h-4 w-4" />
            Mais Filtros
          </Button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-slate-50">
              <TableRow>
                <TableHead className="w-[80px]">ID</TableHead>
                <TableHead>Produto</TableHead>
                <TableHead>Motivo</TableHead>
                <TableHead>Setor</TableHead>
                <TableHead>Qtd.</TableHead>
                <TableHead>Valor Est.</TableHead>
                <TableHead>Operador</TableHead>
                <TableHead>Data/Hora</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {perdasData.map((perda) => (
                <TableRow key={perda.id} className="hover:bg-slate-50/50">
                  <TableCell className="font-medium text-slate-600">#{perda.id}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-slate-100 rounded-md flex items-center justify-center text-xl shadow-sm border border-slate-200">
                        {perda.foto}
                      </div>
                      <span className="font-medium text-slate-900">{perda.categoria}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="bg-slate-100 text-slate-700 font-normal">
                      {perda.motivo}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-slate-600">{perda.setor}</TableCell>
                  <TableCell className="text-slate-900 font-medium">{perda.qtde}</TableCell>
                  <TableCell className="text-red-600 font-semibold">{perda.valor}</TableCell>
                  <TableCell className="text-slate-600">{perda.operador}</TableCell>
                  <TableCell className="text-slate-500 text-sm">{perda.data}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <span className="sr-only">Abrir menu</span>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Ações</DropdownMenuLabel>
                        <DropdownMenuItem>Ver Detalhes</DropdownMenuItem>
                        <DropdownMenuItem>Editar</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-red-600">Excluir</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        
        {/* Pagination Pagination Mock */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-slate-200 bg-slate-50/50">
          <div className="text-sm text-slate-500">
            Mostrando <span className="font-medium text-slate-900">1</span> a <span className="font-medium text-slate-900">7</span> de <span className="font-medium text-slate-900">124</span> registros
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" disabled>Anterior</Button>
            <Button variant="outline" size="sm" className="bg-white">1</Button>
            <Button variant="outline" size="sm">2</Button>
            <Button variant="outline" size="sm">3</Button>
            <span className="text-slate-500 mx-1">...</span>
            <Button variant="outline" size="sm">Próximo</Button>
          </div>
        </div>
      </div>

      {/* Sheet Nova Perda */}
      <Sheet open={isNovaPerdaOpen} onOpenChange={setIsNovaPerdaOpen}>
        <SheetContent className="w-full sm:max-w-md overflow-y-auto" side="right">
          <SheetHeader className="pb-4 border-b border-slate-100">
            <SheetTitle>Registrar Nova Perda</SheetTitle>
            <SheetDescription>
              Preencha os detalhes abaixo para registrar uma perda.
            </SheetDescription>
          </SheetHeader>
          
          <div className="flex flex-col gap-6 py-6">
            {/* Foto Upload Zone */}
            <div className="flex flex-col gap-2">
              <Label>Foto do Produto</Label>
              <div className="border-2 border-dashed border-slate-200 rounded-lg p-6 flex flex-col items-center justify-center bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer group">
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <UploadCloud size={24} />
                </div>
                <p className="text-sm font-medium text-slate-700">Clique para enviar ou arraste a foto</p>
                <p className="text-xs text-slate-500 mt-1">PNG, JPG até 5MB</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="categoria">Categoria</Label>
                <Select>
                  <SelectTrigger id="categoria">
                    <SelectValue placeholder="Selecione..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="hortifruti">🥦 Hortifruti</SelectItem>
                    <SelectItem value="carnes">🥩 Carnes</SelectItem>
                    <SelectItem value="padaria">🍞 Padaria</SelectItem>
                    <SelectItem value="frios">🧀 Frios</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="flex flex-col gap-2">
                <Label htmlFor="motivo">Motivo</Label>
                <Select>
                  <SelectTrigger id="motivo">
                    <SelectValue placeholder="Selecione..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="vencimento">Vencimento</SelectItem>
                    <SelectItem value="avaria">Avaria/Queda</SelectItem>
                    <SelectItem value="furto">Furto</SelectItem>
                    <SelectItem value="qualidade">Baixa Qualidade</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="setor">Setor/Área</Label>
              <Select>
                <SelectTrigger id="setor">
                  <SelectValue placeholder="Onde a perda ocorreu?" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="loja">Área de Vendas (Loja)</SelectItem>
                  <SelectItem value="estoque">Estoque</SelectItem>
                  <SelectItem value="recepcao">Recepção de Mercadorias</SelectItem>
                  <SelectItem value="producao">Área de Produção</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="col-span-2 flex flex-col gap-2">
                <Label htmlFor="qtde">Quantidade</Label>
                <Input id="qtde" type="number" placeholder="Ex: 5" />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="unidade">Unid.</Label>
                <Select defaultValue="kg">
                  <SelectTrigger id="unidade">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="kg">kg</SelectItem>
                    <SelectItem value="un">un</SelectItem>
                    <SelectItem value="cx">cx</SelectItem>
                    <SelectItem value="l">L</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="valor">Valor Unitário (Opcional)</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm">R$</span>
                <Input id="valor" className="pl-9" placeholder="0,00" />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="obs">Observações</Label>
              <Textarea id="obs" placeholder="Detalhes adicionais sobre a perda..." className="resize-none" />
            </div>
            
            {/* Resumo Card */}
            <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 font-medium">Valor Estimado</p>
                <p className="text-xs text-slate-500">Calculado automaticamente</p>
              </div>
              <p className="text-xl font-bold text-primary">R$ 0,00</p>
            </div>
          </div>

          <SheetFooter className="border-t border-slate-100 pt-4 mt-auto">
            <SheetClose asChild>
              <Button variant="outline">Cancelar</Button>
            </SheetClose>
            <Button onClick={() => setIsNovaPerdaOpen(false)}>Salvar Registro</Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>

      {/* Sheet Filtros Avançados */}
      <Sheet open={isFiltrosOpen} onOpenChange={setIsFiltrosOpen}>
        <SheetContent className="w-full sm:max-w-sm" side="right">
          <SheetHeader className="pb-4 border-b border-slate-100">
            <SheetTitle>Filtros Avançados</SheetTitle>
            <SheetDescription>
              Refine a busca por perdas.
            </SheetDescription>
          </SheetHeader>
          
          <div className="flex flex-col gap-6 py-6">
            <div className="flex flex-col gap-2">
              <Label>Período</Label>
              <div className="flex gap-2">
                <Input type="date" className="text-sm" />
                <span className="text-slate-400 self-center">-</span>
                <Input type="date" className="text-sm" />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <Label>Operador</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione um operador" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todos</SelectItem>
                  <SelectItem value="maria">Maria S.</SelectItem>
                  <SelectItem value="carlos">Carlos A.</SelectItem>
                  <SelectItem value="joao">João D.</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-2">
              <Label>Faixa de Valor</Label>
              <div className="flex gap-2 items-center">
                <div className="relative flex-1">
                  <span className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-500 text-xs">R$</span>
                  <Input placeholder="Min" className="pl-7 text-sm" />
                </div>
                <span className="text-slate-400">-</span>
                <div className="relative flex-1">
                  <span className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-500 text-xs">R$</span>
                  <Input placeholder="Max" className="pl-7 text-sm" />
                </div>
              </div>
            </div>
          </div>

          <SheetFooter className="border-t border-slate-100 pt-4 mt-auto gap-2 sm:gap-0">
            <Button variant="ghost" onClick={() => setIsFiltrosOpen(false)}>Limpar</Button>
            <Button onClick={() => setIsFiltrosOpen(false)}>Aplicar Filtros</Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>

    </div>
  );
}