import { Switch, Route, Link } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Layout from "@/components/Layout";
import Dashboard from "@/pages/Dashboard";
import Perdas from "@/pages/Perdas";
import Relatorios from "@/pages/Relatorios";
import Usuarios from "@/pages/Usuarios";
import Configuracoes from "@/pages/Configuracoes";
import Assinatura from "@/pages/Assinatura";
import MobileAppFlow from "@/pages/MobileApp";
import { Smartphone } from "lucide-react";

function Router() {
  return (
    <Switch>
      <Route path="/mobile" component={MobileAppFlow} />
      <Route path="*">
        <Layout>
          <div className="absolute top-4 right-20 z-50 hidden md:block">
             <Link href="/mobile">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-900 text-white text-xs font-medium rounded-full cursor-pointer hover:bg-slate-800 transition-colors shadow-sm">
                <Smartphone size={14} />
                <span>Ver App Mobile</span>
              </div>
            </Link>
          </div>
          <Switch>
            <Route path="/" component={Dashboard}/>
            <Route path="/perdas" component={Perdas}/>
            <Route path="/relatorios" component={Relatorios}/>
            <Route path="/usuarios" component={Usuarios}/>
            <Route path="/configuracoes" component={Configuracoes}/>
            <Route path="/assinatura" component={Assinatura}/>
            <Route component={NotFound} />
          </Switch>
        </Layout>
      </Route>
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;