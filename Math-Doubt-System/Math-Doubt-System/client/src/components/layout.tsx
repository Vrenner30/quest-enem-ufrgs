import { Link, useLocation } from "wouter";
import { GraduationCap, BarChart3, Menu, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import logo from "@/assets/images.png";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: "/", label: "Área do Aluno", icon: GraduationCap },
    { href: "/professor", label: "Painel do Professor", icon: BarChart3 },
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row font-sans text-slate-800">
      {/* Mobile Header */}
      <img 
  src={logo} 
  alt="Vamos Pré-Vestibular" 
  className="h-12 object-contain"
/>
      <div className="md:hidden flex items-center justify-between p-4 bg-white shadow-sm border-b sticky top-0 z-50">
        <div className="flex items-center gap-2 font-bold text-xl text-primary">
          <GraduationCap className="w-6 h-6" />
          <span>PlantãoENEM</span>
        </div>
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 rounded-lg hover:bg-slate-100"
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-slate-200 transform transition-transform duration-300 ease-in-out md:translate-x-0 md:static md:h-screen sticky top-0",
        mobileMenuOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full"
      )}>
        <div className="p-8 hidden md:flex items-center gap-3 font-display font-bold text-2xl text-primary mb-6">
          <div className="bg-primary/10 p-2 rounded-xl">
            <GraduationCap className="w-8 h-8 text-primary" />
          </div>
          Plantão
        </div>

        <nav className="px-4 space-y-2 mt-4 md:mt-0">
          {navItems.map((item) => {
            const isActive = location === item.href;
            return (
              <Link key={item.href} href={item.href} className={cn(
                "flex items-center gap-3 px-4 py-3.5 rounded-xl font-medium transition-all duration-200 group",
                isActive 
                  ? "bg-primary text-white shadow-lg shadow-primary/25" 
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              )}>
                <item.icon className={cn(
                  "w-5 h-5 transition-transform group-hover:scale-110",
                  isActive ? "text-white" : "text-slate-400 group-hover:text-primary"
                )} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-0 w-full p-6">
          <div className="bg-gradient-to-br from-primary/5 to-accent/5 p-4 rounded-2xl border border-slate-100">
            <p className="text-xs font-semibold text-primary mb-1">Dica do dia</p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Responda questões antigas para entender o padrão da prova.
            </p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 lg:p-12 overflow-x-hidden max-w-7xl mx-auto w-full">
        {children}
      </main>

      {/* Overlay for mobile menu */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-30 md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
    </div>
  );
}
