
'use client';

import { useState } from 'react';
import { Package, Plus, Minus, Zap, Cpu, Save, Terminal } from 'lucide-react';
import { closeTicketAction } from './actions';
import { useRouter } from 'next/navigation';

interface Material {
  name: string;
  qty: number;
}

export default function CloseTicketForm({ ticketId, isInstallation }: { ticketId: number, isInstallation: boolean }) {
  const router = useRouter();
  const [materials, setMaterials] = useState<Material[]>([
    { name: 'Conectores', qty: 2 },
    { name: 'Fibra Drop (mtr)', qty: 100 },
    { name: 'Tensores', qty: 4 }
  ]);

  const [loading, setLoading] = useState(false);

  const updateQty = (index: number, delta: number) => {
    const newMaterials = [...materials];
    newMaterials[index].qty = Math.max(0, newMaterials[index].qty + delta);
    setMaterials(newMaterials);
  };

  const addMaterial = () => {
    const name = prompt('Nombre del material:');
    if (name) {
      setMaterials([...materials, { name, qty: 1 }]);
    }
  };

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    try {
      formData.append('materials', JSON.stringify(materials));
      const result = await closeTicketAction(formData);
      if (result.success) {
        router.push('/');
        router.refresh();
      } else {
        alert('Error: ' + result.error);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form action={handleSubmit} className="space-y-6">
      <input type="hidden" name="ticketId" value={ticketId} />
      
      {/* Materials Menu */}
      <div className="glass-card p-6 border-slate-800/40">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-2">
            <Package className="w-5 h-5 text-blue-400" />
            <h4 className="font-bold text-slate-200">Materiales Usados</h4>
          </div>
          <button 
            type="button" 
            onClick={addMaterial}
            className="p-2 bg-slate-900 border border-slate-800 rounded-lg text-slate-400 hover:text-white"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
        
        <div className="space-y-4">
          {materials.map((m, idx) => (
            <div key={idx} className="flex items-center justify-between p-3 bg-slate-950/40 rounded-xl border border-slate-800/30">
              <span className="text-sm font-medium text-slate-300">{m.name}</span>
              <div className="flex items-center gap-4">
                <button 
                  type="button" 
                  onClick={() => updateQty(idx, -1)}
                  className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 active:bg-slate-700"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span className="text-sm font-bold text-white w-6 text-center">{m.qty}</span>
                <button 
                  type="button" 
                  onClick={() => updateQty(idx, 1)}
                  className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 active:bg-slate-700"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Installation Specifics */}
      {isInstallation && (
        <div className="glass-card p-6 border-slate-800/40 space-y-6">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-5 h-5 text-amber-500" />
            <h4 className="font-bold text-slate-200">Datos de Instalación</h4>
          </div>
          
          <div className="space-y-4">
            <div className="relative group">
              <p className="text-[10px] text-slate-500 font-bold uppercase mb-2 ml-1 tracking-tighter">NAP (Caja de Distribución)</p>
              <input 
                name="nap"
                placeholder="Ej: NAP-Sector-3"
                required
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500/50 transition-all"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-[10px] text-slate-500 font-bold uppercase mb-2 ml-1 tracking-tighter">Puerto / Precinto</p>
                <input 
                  name="seal_port"
                  placeholder="Puerto 4"
                  required
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500/50"
                />
              </div>
              <div>
                <p className="text-[10px] text-slate-500 font-bold uppercase mb-2 ml-1 tracking-tighter">MAC del Equipo</p>
                <input 
                  name="mac"
                  placeholder="AA:BB:CC..."
                  required
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500/50 uppercase"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Submit Button */}
      <button 
        disabled={loading}
        className="w-full btn-primary flex items-center justify-center gap-3 py-5 text-lg"
      >
        {loading ? (
          <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        ) : (
          <>
            <Save className="w-5 h-5" />
            Finalizar Ticket
          </>
        )}
      </button>
    </form>
  );
}
