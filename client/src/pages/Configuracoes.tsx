import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Plus, GripVertical, Building2, BellRing, Target, Shield, Tags } from "lucide-react";

export default function Configuracoes() {
  return (
    <div className="flex flex-col gap-6 w-full max-w-5xl mx-auto pb-12">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Configurações</h1>
        <p className="text-slate-500 mt-1">Gerencie as preferências e cadastros base do sistema.</p>
      </div>

      <Tabs defaultValue="categorias" className="w-full">
        <TabsList className="w-full justify-start h-12 bg-transparent border-b border-slate-200 rounded-none p-0 overflow-x-auto overflow-y-hidden">
          <TabsTrigger value="categorias" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none h-12 px-6">
            <Tags className="mr-2 h-4 w-4" /> Categorias
          </TabsTrigger>
          <TabsTrigger value="motivos" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none h-12 px-6">
            <Shield className="mr-2 h-4 w-4" /> Motivos
          </TabsTrigger>
          <TabsTrigger value="metas" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none h-12 px-6">
            <Target className="mr-2 h-4 w-4" /> Metas
          </TabsTrigger>
          <TabsTrigger value="empresa" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none h-12 px-6">
            <Building2 className="mr-2 h-4 w-4" /> Dados da Empresa
          </TabsTrigger>
        </TabsList>

        <TabsContent value="categorias" className="pt-6">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-xl font-semibold text-slate-900">Categorias de Produto</h2>
              <p className="text-sm text-slate-500">Organize os produtos para facilitar o registro.</p>
            </div>
            <Button>
              <Plus className="mr-2 h-4 w-4" /> Nova Categoria
            </Button>
          </div>

          <div className="flex flex-col gap-3">
            {[
              { id: 1, nome: "Hortifruti", icone: "🥦", cor: "bg-emerald-100 text-emerald-800", status: true },
              { id: 2, nome: "Carnes", icone: "🥩", cor: "bg-red-100 text-red-800", status: true },
              { id: 3, nome: "Padaria", icone: "🍞", cor: "bg-amber-100 text-amber-800", status: true },
              { id: 4, nome: "Frios e Laticínios", icone: "🧀", cor: "bg-yellow-100 text-yellow-800", status: true },
              { id: 5, nome: "Bebidas", icone: "🧃", cor: "bg-blue-100 text-blue-800", status: false },
            ].map(cat => (
              <div key={cat.id} className="flex items-center justify-between p-4 bg-white border border-slate-200 rounded-lg shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="cursor-grab text-slate-400 hover:text-slate-600">
                    <GripVertical size={20} />
                  </div>
                  <div className={`w-10 h-10 flex items-center justify-center rounded-lg text-lg ${cat.cor}`}>
                    {cat.icone}
                  </div>
                  <span className="font-medium text-slate-900">{cat.nome}</span>
                </div>
                <div className="flex items-center gap-4">
                  <Badge variant={cat.status ? "default" : "secondary"} className={cat.status ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100" : ""}>
                    {cat.status ? "Ativa" : "Inativa"}
                  </Badge>
                  <Switch checked={cat.status} />
                  <Button variant="ghost" size="sm">Editar</Button>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="empresa" className="pt-6">
          <Card>
            <CardHeader>
              <CardTitle>Dados da Empresa</CardTitle>
              <CardDescription>Informações cadastrais e fiscais.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="razao">Razão Social</Label>
                  <Input id="razao" defaultValue="Supermercado Boa Vista LTDA" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cnpj">CNPJ</Label>
                  <Input id="cnpj" defaultValue="12.345.678/0001-99" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="endereco">Endereço</Label>
                  <Input id="endereco" defaultValue="Av. Paulista, 1000" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="unidade">Unidade Padrão</Label>
                  <Select defaultValue="kg">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="kg">Quilogramas (kg)</SelectItem>
                      <SelectItem value="un">Unidades (un)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button>Salvar Alterações</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="metas" className="pt-6">
          <Card>
            <CardHeader>
              <CardTitle>Configuração de Metas e Alertas</CardTitle>
              <CardDescription>Defina limites toleráveis de perda e seja avisado.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between p-4 border border-slate-100 bg-slate-50 rounded-lg">
                <div className="flex flex-col gap-1">
                  <span className="font-medium text-slate-900">Alerta de Prevenção (Email)</span>
                  <span className="text-sm text-slate-500">Notificar gerentes quando a perda atingir 80% da meta.</span>
                </div>
                <Switch defaultChecked />
              </div>
              <Button variant="outline">
                <Plus className="mr-2 h-4 w-4" /> Adicionar Nova Meta
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}