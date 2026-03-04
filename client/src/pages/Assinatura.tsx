import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, CreditCard as CreditCardIcon, FileText } from "lucide-react";

export default function Assinatura() {
  return (
    <div className="flex flex-col gap-6 w-full max-w-4xl mx-auto pb-12">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Assinatura e Planos</h1>
        <p className="text-slate-500 mt-1">Gerencie seu plano atual e informações de faturamento.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 flex flex-col gap-6">
          <Card className="border-primary/20 bg-primary/5 shadow-sm">
            <CardHeader className="pb-4">
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-xl flex items-center gap-2 text-primary">
                    Plano Web + App Mobile
                    <Badge className="bg-primary hover:bg-primary/90 text-white">Ativo</Badge>
                  </CardTitle>
                  <CardDescription className="mt-2 text-slate-600">
                    Acesso completo ao dashboard gerencial e aplicativo para operadores.
                  </CardDescription>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-slate-900">R$ 299</div>
                  <div className="text-sm text-slate-500">/mês</div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2 text-sm text-slate-700">
                  <CheckCircle2 size={16} className="text-emerald-500" /> Até 20 usuários
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-700">
                  <CheckCircle2 size={16} className="text-emerald-500" /> Relatórios ilimitados
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-700">
                  <CheckCircle2 size={16} className="text-emerald-500" /> Suporte prioritário
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex gap-3 border-t border-primary/10 pt-4 mt-2">
              <Button variant="outline" className="bg-white">Mudar de Plano</Button>
              <Button variant="ghost" className="text-red-600 hover:text-red-700 hover:bg-red-50">Cancelar Assinatura</Button>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <FileText size={20} className="text-slate-500" />
                Histórico de Faturas
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-0 divide-y divide-slate-100 border border-slate-100 rounded-lg">
                {[
                  { data: '01/05/2024', valor: 'R$ 299,00', status: 'Pago' },
                  { data: '01/04/2024', valor: 'R$ 299,00', status: 'Pago' },
                  { data: '01/03/2024', valor: 'R$ 299,00', status: 'Pago' },
                ].map((fatura, i) => (
                  <div key={i} className="flex items-center justify-between p-4">
                    <div className="flex flex-col">
                      <span className="font-medium text-slate-900">{fatura.data}</span>
                      <span className="text-sm text-slate-500">{fatura.valor}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge className="bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 shadow-none">
                        {fatura.status}
                      </Badge>
                      <Button variant="ghost" size="sm" className="text-primary h-8 px-2">PDF</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="flex flex-col gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <CreditCardIcon size={20} className="text-slate-500" />
                Método de Pagamento
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4 p-4 border border-slate-200 rounded-lg mb-4 bg-slate-50">
                <div className="w-12 h-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-xs italic">VISA</div>
                <div className="flex flex-col">
                  <span className="font-medium text-slate-900 text-sm">•••• •••• •••• 4242</span>
                  <span className="text-xs text-slate-500">Expira em 12/28</span>
                </div>
              </div>
              <Button variant="outline" className="w-full">Atualizar Cartão</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}