
import sql from "@/lib/db";
import { ChevronLeft, MapPin, Phone, User, Calendar, ArrowRight } from "lucide-react";
import Link from 'next/link';

async function getTickets(type: string) {
  return await sql`
    SELECT t.*, c.first_name, c.last_name, c.address, c.phone
    FROM tickets t
    JOIN clients c ON t.client_id = c.id
    WHERE t.type = ${type} 
      AND t.state NOT IN ('CERRADO', 'RESUELTO')
    ORDER BY t.creation_date ASC
  `;
}

export default async function TicketListPage({ params }: { params: Promise<{ type: string }> }) {
  const { type } = await params;
  const tickets = await getTickets(type);

  const titleMap: Record<string, string> = {
    'INSTALACION': 'Instalaciones',
    'SOPORTE': 'Soporte Técnico',
    'RETIRO': 'Retiros',
  };

  return (
    <div className="flex flex-col min-h-screen animate-in">
      {/* Header */}
      <header className="p-6 flex items-center gap-4 bg-slate-900/50 border-b border-slate-800 sticky top-0 z-20 backdrop-blur-md">
        <Link href="/" className="p-2 bg-slate-800 rounded-xl hover:bg-slate-700 transition-colors">
          <ChevronLeft className="w-5 h-5 text-slate-300" />
        </Link>
        <div>
          <h1 className="text-xl font-bold font-outfit">{titleMap[type] || type}</h1>
          <p className="text-xs text-slate-500 font-medium">{tickets.length} órdenes abiertas</p>
        </div>
      </header>

      {/* List */}
      <main className="p-6 flex-1 space-y-4">
        {tickets.length === 0 ? (
          <div className="flex flex-col items-center justify-center pt-20 text-slate-500">
            <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center mb-4">
              <Calendar className="w-8 h-8 opacity-20" />
            </div>
            <p className="font-medium text-slate-400">Todo al día</p>
            <p className="text-sm">No hay tickets pendientes en esta sección.</p>
          </div>
        ) : (
          tickets.map((ticket) => (
            <Link 
              key={ticket.id} 
              href={`/tickets/detail/${ticket.id}`}
              className="block glass-card border-slate-800/60 p-5 hover:border-slate-600 transition-all group"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center">
                    <User className="w-4 h-4 text-blue-400" />
                  </div>
                  <h4 className="font-bold text-slate-100">{ticket.first_name} {ticket.last_name}</h4>
                </div>
                <span className="text-[10px] font-bold px-2 py-1 bg-slate-950 border border-slate-800 rounded-full text-slate-500 uppercase tracking-tight">
                  ID #{ticket.id}
                </span>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-slate-500 mt-1 shrink-0" />
                  <p className="text-sm text-slate-400 leading-relaxed font-medium">{ticket.address}</p>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-slate-500 shrink-0" />
                  <p className="text-sm text-slate-400">{ticket.phone}</p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-800/50">
                <div className="flex items-center gap-2">
                   <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                   <span className="text-xs text-amber-500 font-bold uppercase tracking-widest">{ticket.state}</span>
                </div>
                <div className="flex items-center gap-1 text-blue-400 text-xs font-bold uppercase tracking-wider group-hover:translate-x-1 transition-transform">
                  Atender <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            </Link>
          ))
        )}
      </main>
    </div>
  );
}
