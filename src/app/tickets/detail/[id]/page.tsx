
import sql from "@/lib/db";
import { ChevronLeft, MapPin, Phone, User, Package, Zap, Cpu, Save } from "lucide-react";
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import CloseTicketForm from "./CloseTicketForm";

async function getTicket(id: string) {
  const tickets = await sql`
    SELECT t.*, c.first_name, c.last_name, c.address, c.phone
    FROM tickets t
    JOIN clients c ON t.client_id = c.id
    WHERE t.id = ${id}
  `;
  return tickets[0];
}

export default async function TicketDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const ticket = await getTicket(id);

  if (!ticket) {
    notFound();
  }

  const isInstallation = ticket.type === 'INSTALACION';

  return (
    <div className="flex flex-col min-h-screen animate-in bg-slate-950">
      {/* Header */}
      <header className="p-6 flex items-center justify-between bg-slate-900/80 border-b border-slate-800 sticky top-0 z-30 backdrop-blur-xl">
        <div className="flex items-center gap-4">
          <Link href={`/tickets/${ticket.type}`} className="p-2 bg-slate-800 rounded-xl hover:bg-slate-700 transition-colors">
            <ChevronLeft className="w-5 h-5 text-slate-300" />
          </Link>
          <h1 className="text-xl font-bold font-outfit">Orden #{ticket.id}</h1>
        </div>
        <div className="px-3 py-1 bg-blue-500/10 text-blue-400 text-[10px] font-black rounded-full border border-blue-500/20 uppercase tracking-tighter">
          {ticket.type}
        </div>
      </header>

      <main className="flex-1 pb-10">
        {/* Client Info Card */}
        <section className="p-6">
          <div className="glass-card bg-gradient-to-br from-slate-800/80 to-slate-900/80 p-6 shadow-xl border-slate-700/50">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-indigo-500/20 flex items-center justify-center text-indigo-400 border border-indigo-500/30">
                <User className="w-7 h-7" />
              </div>
              <div>
                <p className="text-xs text-indigo-400 font-bold uppercase tracking-widest mb-0.5">Cliente</p>
                <h2 className="text-xl font-bold text-white">{ticket.first_name} {ticket.last_name}</h2>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-slate-500" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 font-bold uppercase mb-1">Ubicación</p>
                  <p className="text-sm text-slate-300 font-medium leading-relaxed">{ticket.address}</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-slate-500" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 font-bold uppercase mb-1">Contacto</p>
                  <p className="text-sm text-slate-300 font-medium">{ticket.phone}</p>
                </div>
              </div>
            </div>

            {ticket.description && (
              <div className="mt-6 p-4 bg-slate-950/50 rounded-xl border border-slate-800/50">
                <p className="text-[10px] text-slate-500 font-bold uppercase mb-2">Descripción del Problema</p>
                <p className="text-sm text-slate-400 italic">"{ticket.description}"</p>
              </div>
            )}
          </div>
        </section>

        {/* Resolution Form (Client Component) */}
        <section className="px-6 space-y-6">
          <div className="flex items-center gap-3 px-2">
            <div className="w-1.5 h-6 bg-blue-500 rounded-full" />
            <h3 className="font-bold text-slate-100 font-outfit uppercase tracking-wider text-sm">Registro de Resolución</h3>
          </div>
          
          <CloseTicketForm ticketId={ticket.id} isInstallation={isInstallation} />
        </section>
      </main>
    </div>
  );
}
