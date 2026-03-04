import { useState } from "react";
import { 
  Camera, 
  Image as ImageIcon, 
  ChevronLeft, 
  ArrowRight,
  CheckCircle2,
  Bell,
  Home,
  Clock,
  User as UserIcon,
  WifiOff
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

// Simula a tela do app mobile
export default function MobileAppFlow() {
  const [step, setStep] = useState(0); // 0: Home, 1: BottomSheet Foto, 2: Camera, 3: Form P1, 4: Form P2, 5: Form P3, 6: Success

  const renderStep = () => {
    switch(step) {
      case 0:
        return (
          <div className="flex flex-col h-full bg-slate-50">
            {/* Header */}
            <div className="bg-primary text-white pt-12 pb-6 px-6 rounded-b-3xl shadow-md">
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center border border-white/30 backdrop-blur-sm">
                    <span className="font-bold">MS</span>
                  </div>
                  <div>
                    <p className="text-xs text-primary-foreground opacity-80">Olá, Maria</p>
                    <p className="font-semibold">Supermercado Boa Vista</p>
                  </div>
                </div>
                <button className="relative w-10 h-10 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-sm">
                  <Bell size={20} />
                  <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-primary"></span>
                </button>
              </div>
              
              <div className="bg-white/10 rounded-2xl p-4 backdrop-blur-md border border-white/20">
                <p className="text-sm opacity-90 mb-1">Suas perdas hoje</p>
                <div className="flex items-end justify-between">
                  <h2 className="text-3xl font-bold">4 <span className="text-lg font-normal opacity-80">registros</span></h2>
                  <span className="text-lg font-medium opacity-90">R$ 145,50</span>
                </div>
              </div>
            </div>

            {/* Feed */}
            <div className="flex-1 px-6 py-6 overflow-y-auto pb-24">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-semibold text-slate-800">Últimos Registros</h3>
                <span className="text-sm text-primary font-medium">Ver todos</span>
              </div>
              
              <div className="flex flex-col gap-3">
                {[
                  { img: '🥦', cat: 'Hortifruti', val: 'R$ 45,90', time: '14:30' },
                  { img: '🧃', cat: 'Bebidas', val: 'R$ 25,00', time: '09:10' },
                  { img: '🍞', cat: 'Padaria', val: 'R$ 15,00', time: 'Ontem' },
                ].map((item, i) => (
                  <div key={i} className="bg-white p-4 rounded-xl flex items-center gap-4 shadow-sm border border-slate-100">
                    <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center text-2xl">
                      {item.img}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-slate-900">{item.cat}</h4>
                      <p className="text-sm text-slate-500">{item.time}</p>
                    </div>
                    <div className="font-semibold text-slate-700">{item.val}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* FAB */}
            <div className="absolute bottom-24 left-0 right-0 flex justify-center">
              <button 
                onClick={() => setStep(1)}
                className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center shadow-lg shadow-primary/40 active:scale-95 transition-transform"
              >
                <Camera size={28} />
              </button>
            </div>

            {/* Bottom Nav */}
            <div className="absolute bottom-0 left-0 right-0 h-20 bg-white border-t border-slate-100 flex items-center justify-around px-6 pb-2">
              <button className="flex flex-col items-center text-primary gap-1">
                <Home size={24} />
                <span className="text-[10px] font-medium">Início</span>
              </button>
              <button className="flex flex-col items-center text-slate-400 gap-1 mr-8">
                <Clock size={24} />
                <span className="text-[10px] font-medium">Histórico</span>
              </button>
              <button className="flex flex-col items-center text-slate-400 gap-1 ml-8">
                <Bell size={24} />
                <span className="text-[10px] font-medium">Avisos</span>
              </button>
              <button className="flex flex-col items-center text-slate-400 gap-1">
                <UserIcon size={24} />
                <span className="text-[10px] font-medium">Perfil</span>
              </button>
            </div>
          </div>
        );

      case 1:
        return (
          <div className="flex flex-col h-full bg-slate-900/40 justify-end">
            <div className="bg-white rounded-t-3xl p-6 pb-12 animate-in slide-in-from-bottom-full duration-300">
              <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mb-6"></div>
              <h3 className="text-xl font-bold text-slate-900 mb-6 text-center">Registrar Perda</h3>
              
              <div className="flex flex-col gap-3">
                <Button 
                  onClick={() => setStep(2)} 
                  className="h-14 text-base rounded-xl bg-primary hover:bg-primary/90 flex items-center justify-start px-6 gap-4"
                >
                  <Camera size={24} />
                  Tirar foto agora
                </Button>
                <Button 
                  onClick={() => setStep(3)} 
                  variant="outline" 
                  className="h-14 text-base rounded-xl border-slate-200 flex items-center justify-start px-6 gap-4"
                >
                  <ImageIcon size={24} className="text-slate-500" />
                  Escolher da galeria
                </Button>
              </div>
              
              <Button onClick={() => setStep(0)} variant="ghost" className="w-full mt-4 h-12 text-slate-500">
                Cancelar
              </Button>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="flex flex-col h-full bg-black">
            <div className="pt-12 px-6 pb-4 flex items-center">
              <button onClick={() => setStep(0)} className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white backdrop-blur-md">
                <ChevronLeft size={24} />
              </button>
            </div>
            
            <div className="flex-1 relative flex items-center justify-center">
              {/* Câmera viewfinder simulado */}
              <div className="w-64 h-64 border-2 border-white/50 rounded-2xl relative">
                <div className="absolute -top-2 -left-2 w-8 h-8 border-t-4 border-l-4 border-primary rounded-tl-xl"></div>
                <div className="absolute -top-2 -right-2 w-8 h-8 border-t-4 border-r-4 border-primary rounded-tr-xl"></div>
                <div className="absolute -bottom-2 -left-2 w-8 h-8 border-b-4 border-l-4 border-primary rounded-bl-xl"></div>
                <div className="absolute -bottom-2 -right-2 w-8 h-8 border-b-4 border-r-4 border-primary rounded-br-xl"></div>
                
                <div className="absolute inset-0 flex items-center justify-center text-white/30 text-center px-4">
                  Enquadre o produto avariado aqui
                </div>
              </div>
            </div>

            <div className="h-40 bg-black/80 flex items-center justify-center pb-8">
              <button onClick={() => setStep(3)} className="w-20 h-20 bg-white rounded-full border-4 border-slate-300 flex items-center justify-center active:scale-95 transition-transform">
                <div className="w-16 h-16 bg-white rounded-full border border-slate-200"></div>
              </button>
            </div>
          </div>
        );

      case 3: // Form 1/3
        return (
          <div className="flex flex-col h-full bg-white">
            <div className="pt-12 px-4 pb-4 flex items-center justify-between border-b border-slate-100">
              <button onClick={() => setStep(0)} className="p-2 text-slate-600">
                <ChevronLeft size={24} />
              </button>
              <div className="font-medium text-slate-900">Passo 1 de 3</div>
              <div className="w-10"></div>
            </div>
            
            <div className="h-1 w-full bg-slate-100">
              <div className="h-full bg-primary w-1/3"></div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
              <div className="w-full h-32 bg-slate-100 rounded-xl flex items-center justify-center overflow-hidden border border-slate-200">
                <div className="text-4xl">🍎</div>
                <div className="absolute bg-black/50 text-white text-xs px-2 py-1 rounded bottom-2 right-2">Foto capturada</div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-base">Categoria do Produto</Label>
                  <Select>
                    <SelectTrigger className="h-14 text-base rounded-xl">
                      <SelectValue placeholder="Selecione..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="hortifruti">🥦 Hortifruti</SelectItem>
                      <SelectItem value="carnes">🥩 Carnes</SelectItem>
                      <SelectItem value="padaria">🍞 Padaria</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label className="text-base">Motivo da Perda</Label>
                  <Select>
                    <SelectTrigger className="h-14 text-base rounded-xl">
                      <SelectValue placeholder="Selecione..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="vencimento">Vencimento</SelectItem>
                      <SelectItem value="avaria">Avaria/Queda</SelectItem>
                      <SelectItem value="qualidade">Baixa Qualidade</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label className="text-base">Setor/Área</Label>
                  <Select>
                    <SelectTrigger className="h-14 text-base rounded-xl">
                      <SelectValue placeholder="Selecione..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="loja">Loja (Gôndolas)</SelectItem>
                      <SelectItem value="estoque">Estoque</SelectItem>
                      <SelectItem value="recepcao">Recepção</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-slate-100">
              <Button onClick={() => setStep(4)} className="w-full h-14 text-lg rounded-xl">
                Próximo <ArrowRight className="ml-2" size={20} />
              </Button>
            </div>
          </div>
        );

      case 4: // Form 2/3
        return (
          <div className="flex flex-col h-full bg-white">
            <div className="pt-12 px-4 pb-4 flex items-center justify-between border-b border-slate-100">
              <button onClick={() => setStep(3)} className="p-2 text-slate-600">
                <ChevronLeft size={24} />
              </button>
              <div className="font-medium text-slate-900">Passo 2 de 3</div>
              <div className="w-10"></div>
            </div>
            
            <div className="h-1 w-full bg-slate-100">
              <div className="h-full bg-primary w-2/3"></div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
              <div className="space-y-6">
                <div className="grid grid-cols-3 gap-3">
                  <div className="col-span-2 space-y-2">
                    <Label className="text-base">Quantidade</Label>
                    <Input type="number" placeholder="0" className="h-14 text-lg rounded-xl" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-base">Unid.</Label>
                    <Select defaultValue="kg">
                      <SelectTrigger className="h-14 text-base rounded-xl">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="kg">kg</SelectItem>
                        <SelectItem value="un">un</SelectItem>
                        <SelectItem value="cx">cx</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label className="text-base">Valor Unitário (Opcional)</Label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 font-medium">R$</span>
                    <Input className="h-14 pl-12 text-lg rounded-xl" placeholder="0,00" />
                  </div>
                </div>
                
                <div className="space-y-2 pt-4">
                  <Label className="text-base">Data/Hora da Constatação</Label>
                  <Input type="datetime-local" className="h-14 text-base rounded-xl" defaultValue="2024-05-15T14:30" />
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-slate-100">
              <Button onClick={() => setStep(5)} className="w-full h-14 text-lg rounded-xl">
                Próximo <ArrowRight className="ml-2" size={20} />
              </Button>
            </div>
          </div>
        );

      case 5: // Form 3/3
        return (
          <div className="flex flex-col h-full bg-white">
            <div className="pt-12 px-4 pb-4 flex items-center justify-between border-b border-slate-100">
              <button onClick={() => setStep(4)} className="p-2 text-slate-600">
                <ChevronLeft size={24} />
              </button>
              <div className="font-medium text-slate-900">Passo 3 de 3</div>
              <div className="w-10"></div>
            </div>
            
            <div className="h-1 w-full bg-slate-100">
              <div className="h-full bg-primary w-full"></div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
              <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 text-center">
                <p className="text-sm text-slate-600 font-medium mb-1">Valor Estimado da Perda</p>
                <p className="text-4xl font-bold text-primary">R$ 45,90</p>
                <p className="text-xs text-slate-500 mt-2">Calculado automaticamente</p>
              </div>

              <div className="space-y-2 mt-4">
                <Label className="text-base">Observações Adicionais</Label>
                <Textarea 
                  placeholder="Algum detalhe importante? (Opcional)" 
                  className="min-h-[120px] text-base rounded-xl resize-none p-4" 
                />
              </div>

              <div className="bg-slate-50 rounded-xl p-4 mt-4">
                <h4 className="font-medium text-slate-800 mb-2">Resumo</h4>
                <div className="text-sm text-slate-600 flex flex-col gap-1">
                  <div className="flex justify-between"><span>Categoria:</span> <span className="font-medium">Hortifruti</span></div>
                  <div className="flex justify-between"><span>Motivo:</span> <span className="font-medium">Avaria</span></div>
                  <div className="flex justify-between"><span>Quantidade:</span> <span className="font-medium">3 kg</span></div>
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-slate-100">
              <Button onClick={() => setStep(6)} className="w-full h-14 text-lg rounded-xl bg-emerald-600 hover:bg-emerald-700">
                Confirmar Registro
              </Button>
            </div>
          </div>
        );

      case 6: // Sucesso
        return (
          <div className="flex flex-col h-full bg-emerald-600 items-center justify-center p-6 text-center">
            <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mb-8 animate-in zoom-in duration-500">
              <CheckCircle2 size={64} className="text-white" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-2">Sucesso!</h2>
            <p className="text-emerald-100 text-lg mb-12">Sua perda foi registrada e sincronizada com o painel gerencial.</p>
            
            <div className="w-full space-y-4">
              <Button onClick={() => setStep(1)} className="w-full h-14 text-lg rounded-xl bg-white text-emerald-700 hover:bg-emerald-50">
                Registrar outra perda
              </Button>
              <Button onClick={() => setStep(0)} variant="ghost" className="w-full h-14 text-lg rounded-xl text-emerald-100 hover:bg-emerald-700/50 hover:text-white">
                Voltar para o Início
              </Button>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="flex items-center justify-center h-full bg-slate-200 p-4 py-8">
      <div className="w-[375px] h-[812px] bg-white rounded-[3rem] shadow-2xl overflow-hidden border-[8px] border-slate-800 relative">
        {/* Notch simulation */}
        <div className="absolute top-0 inset-x-0 h-7 flex justify-center z-50">
          <div className="w-32 h-6 bg-slate-800 rounded-b-xl"></div>
        </div>
        
        {/* Status bar simulation */}
        <div className="absolute top-1 inset-x-6 flex justify-between z-50 text-[10px] font-medium text-white mix-blend-difference">
          <span>09:41</span>
          <div className="flex gap-1">
            <span>LTE</span>
            <div className="w-5 h-2.5 border border-current rounded-sm"></div>
          </div>
        </div>

        {renderStep()}
      </div>
      
      <div className="ml-12 max-w-sm hidden lg:block">
        <h2 className="text-2xl font-bold text-slate-800 mb-4">Simulador Mobile</h2>
        <p className="text-slate-600 mb-6">
          Esta tela simula o aplicativo móvel usado pelos operadores de loja. O foco é na velocidade e simplicidade de uso com uma mão.
        </p>
        <div className="space-y-2">
          <h3 className="font-semibold text-slate-800">Fluxo interativo:</h3>
          <ul className="list-disc pl-5 text-sm text-slate-600 space-y-1">
            <li>Home com visão rápida</li>
            <li>Captura de foto (Botão central)</li>
            <li>Formulário simplificado em 3 etapas</li>
            <li>Tela de sucesso clara</li>
          </ul>
        </div>
        <Button variant="outline" className="mt-8 bg-white" onClick={() => setStep(0)}>Reiniciar Fluxo</Button>
      </div>
    </div>
  );
}