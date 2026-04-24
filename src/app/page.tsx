import sql from "@/lib/db";
export const dynamic = 'force-dynamic';

import { Hammer, Settings, LogOut, ChevronRight, HardDrive, Wrench, User } from "lucide-react";
import Link from 'next/link';
import { handleLogout } from "@/lib/actions";
import { getSession } from "@/lib/auth";


async function getStats() {
  const stats = await sql`
    SELECT type, count(*) as count 
    FROM tickets 
    WHERE state NOT IN ('CERRADO', 'RESUELTO')
    GROUP BY type
  `;
  
  const counts = {
    INSTALACION: 0,
    SOPORTE: 0,
    RETIRO: 0
  };
  
  stats.forEach(row => {
    if (row.type in counts) {
      counts[row.type as keyof typeof counts] = parseInt(row.count);
    }
  });
  
  return counts;
}

export default async function HomePage() {
  const stats = await getStats();
  const session = await getSession();
  const user = session?.user;


  const menuItems = [
    { 
      id: 'INSTALACION', 
      title: 'Instalaciones', 
      count: stats.INSTALACION, 
      icon: <Hammer className="w-6 h-6" />, 
      color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
      href: '/tickets/INSTALACION'
    },
    { 
      id: 'SOPORTE', 
      title: 'Soporte Técnico', 
      count: stats.SOPORTE, 
      icon: <Wrench className="w-6 h-6" />, 
      color: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
      href: '/tickets/SOPORTE'
    },
    { 
      id: 'RETIRO', 
      title: 'Retiro de Equipos', 
      count: stats.RETIRO, 
      icon: <HardDrive className="w-6 h-6" />, 
      color: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
      href: '/tickets/RETIRO'
    },
  ];

  return (
    <div className="flex flex-col h-full animate-in">
      {/* Header */}
      <header className="p-8 pb-4">
        <div className="flex justify-between items-center mb-10">
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30">
                <span className="text-white font-black text-xl italic leading-none">F</span>
             </div>
             <div>
                <h1 className="text-2xl font-black font-outfit tracking-tight leading-none">FLURED</h1>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[10px] font-bold text-blue-500 bg-blue-500/10 px-1.5 rounded uppercase tracking-widest">Technical</span>
                  {user && (
                    <span className="text-[10px] font-bold text-slate-500 bg-slate-800 px-1.5 rounded uppercase tracking-widest flex items-center gap-1">
                      <User className="w-2 h-2" /> {user.name}
                    </span>
                  )}
                </div>

             </div>
          </div>
          <div className="flex gap-2">
            <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400">
              <Settings className="w-5 h-5" />
            </div>
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-700 p-8 rounded-[2rem] shadow-2xl shadow-indigo-950/50 mb-10 relative overflow-hidden group">
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
               <div className="w-2 h-2 rounded-full bg-blue-300 animate-pulse" />
               <p className="text-blue-100 text-[10px] font-bold uppercase tracking-widest opacity-80">Órdenes Activas</p>
            </div>
            <h2 className="text-5xl font-black text-white mb-6">
              {stats.INSTALACION + stats.SOPORTE + stats.RETIRO}
            </h2>
            <div className="flex items-center gap-4">
               <span className="text-xs font-bold text-white/60 bg-white/10 px-3 py-1.5 rounded-full backdrop-blur-sm">
                 Actualizado hace 1m
               </span>
            </div>
          </div>
          {/* Decorative shapes */}
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:scale-110 transition-transform duration-1000" />
          <div className="absolute left-1/2 -bottom-20 w-60 h-60 bg-indigo-400/20 rounded-full blur-3xl" />
        </div>
      </header>

      {/* Menu Sections */}
      <main className="flex-1 px-8 space-y-5">
        <div className="flex items-center justify-between px-2 mb-4">
           <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Servicios</h3>
           <Link href="/history" className="text-[10px] font-bold text-blue-500 hover:underline">Ver Historial</Link>
        </div>
        
        {menuItems.map((item) => (
          <Link 
            key={item.id} 
            href={item.href}
            className="flex items-center justify-between p-5 glass-card hover:bg-slate-800/60 transition-all border-slate-700/30 group"
          >
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-2xl border ${item.color}`}>
                {item.icon}
              </div>
              <div>
                <h4 className="font-bold text-slate-100">{item.title}</h4>
                <p className="text-sm text-slate-500">
                  {item.count === 0 ? 'Sin pendientes' : `${item.count} tickets por atender`}
                </p>
              </div>
            </div>
            <div className="bg-slate-900 p-2 rounded-xl group-hover:bg-slate-700 transition-colors">
              <ChevronRight className="w-5 h-5 text-slate-500" />
            </div>
          </Link>
        ))}
      </main>

      {/* Footer Nav */}
      <footer className="p-6">
        <form action={handleLogout}>
          <button type="submit" className="w-full flex items-center justify-center gap-2 text-slate-400 hover:text-red-400 transition-colors py-4">
            <LogOut className="w-4 h-4" />
            <span className="text-sm font-medium">Cerrar Sesión Técnico</span>
          </button>
        </form>
      </footer>

    </div>
  );
}
