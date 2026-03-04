import { useState } from "react";
import { 
  Users, 
  Search, 
  Plus, 
  MoreHorizontal,
  Mail,
  ShieldAlert,
  CheckCircle2,
  XCircle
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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const usersData = [
  { id: 1, nome: "João Diretor", email: "joao@supermercado.com", perfil: "Admin", setor: "Todos", status: "Ativo", avatar: "https://i.pravatar.cc/150?u=1" },
  { id: 2, nome: "Maria Silva", email: "maria@supermercado.com", perfil: "Gerente", setor: "Loja", status: "Ativo", avatar: "https://i.pravatar.cc/150?u=2" },
  { id: 3, nome: "Carlos Almeida", email: "carlos@supermercado.com", perfil: "Operador", setor: "Açougue", status: "Ativo", avatar: "https://i.pravatar.cc/150?u=3" },
  { id: 4, nome: "Ana Lúcia", email: "ana@supermercado.com", perfil: "Operador", setor: "Padaria", status: "Inativo", avatar: "https://i.pravatar.cc/150?u=4" },
  { id: 5, nome: "Roberto Frias", email: "roberto@supermercado.com", perfil: "Operador", setor: "Frios", status: "Pendente", avatar: "" },
];

export default function Usuarios() {
  return (
    <div className="flex flex-col gap-6 w-full max-w-7xl mx-auto pb-12">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Gestão de Usuários</h1>
          <p className="text-slate-500 mt-1">Gerencie acessos e permissões da sua equipe.</p>
        </div>
        
        <Dialog>
          <DialogTrigger asChild>
            <Button className="shadow-sm">
              <Plus className="mr-2 h-4 w-4" />
              Convidar Usuário
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Convidar Novo Usuário</DialogTitle>
              <DialogDescription>
                Envie um convite para que um membro da equipe acesse o sistema.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="name">Nome Completo</Label>
                <Input id="name" placeholder="Ex: Lucas Mendes" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">E-mail</Label>
                <Input id="email" type="email" placeholder="lucas@exemplo.com" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="role">Perfil de Acesso</Label>
                <Select defaultValue="operador">
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione um perfil" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="operador">Operador (Apenas registrar)</SelectItem>
                    <SelectItem value="gerente">Gerente (Relatórios e metas)</SelectItem>
                    <SelectItem value="admin">Admin (Acesso total)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="sector">Setor de Atuação</Label>
                <Select defaultValue="loja">
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione um setor" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="loja">Loja / Frente de Caixa</SelectItem>
                    <SelectItem value="acougue">Açougue</SelectItem>
                    <SelectItem value="padaria">Padaria</SelectItem>
                    <SelectItem value="estoque">Estoque</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button type="submit">Enviar Convite</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input 
            placeholder="Buscar por nome ou e-mail..." 
            className="pl-9 bg-slate-50 border-slate-200"
          />
        </div>
        <div className="flex items-center gap-3">
          <Select defaultValue="todos">
            <SelectTrigger className="w-[150px] bg-slate-50 border-slate-200">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Todos Status</SelectItem>
              <SelectItem value="ativos">Ativos</SelectItem>
              <SelectItem value="inativos">Inativos</SelectItem>
              <SelectItem value="pendentes">Pendentes</SelectItem>
            </SelectContent>
          </Select>
          <Select defaultValue="todos">
            <SelectTrigger className="w-[150px] bg-slate-50 border-slate-200">
              <SelectValue placeholder="Perfil" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Todos Perfis</SelectItem>
              <SelectItem value="admin">Admin</SelectItem>
              <SelectItem value="gerente">Gerente</SelectItem>
              <SelectItem value="operador">Operador</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-slate-50">
              <TableRow>
                <TableHead>Usuário</TableHead>
                <TableHead>Perfil</TableHead>
                <TableHead>Setor</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {usersData.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-9 w-9">
                        <AvatarImage src={user.avatar} />
                        <AvatarFallback>{user.nome.substring(0,2).toUpperCase()}</AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col">
                        <span className="font-medium text-slate-900">{user.nome}</span>
                        <span className="text-xs text-slate-500">{user.email}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1.5">
                      {user.perfil === 'Admin' && <ShieldAlert size={14} className="text-red-500" />}
                      <span className={user.perfil === 'Admin' ? 'font-medium text-slate-900' : 'text-slate-600'}>
                        {user.perfil}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="text-slate-600">{user.setor}</TableCell>
                  <TableCell>
                    {user.status === 'Ativo' && (
                      <Badge className="bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200">Ativo</Badge>
                    )}
                    {user.status === 'Inativo' && (
                      <Badge variant="secondary" className="bg-slate-100 text-slate-600">Inativo</Badge>
                    )}
                    {user.status === 'Pendente' && (
                      <Badge variant="outline" className="text-orange-600 border-orange-200 bg-orange-50">Pendente</Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Ações</DropdownMenuLabel>
                        <DropdownMenuItem>Editar Usuário</DropdownMenuItem>
                        {user.status === 'Pendente' && (
                          <DropdownMenuItem>Reenviar Convite</DropdownMenuItem>
                        )}
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-red-600">Desativar Conta</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}