
'use server';

import sql from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function closeTicketAction(formData: FormData) {
  const ticketId = formData.get('ticketId')?.toString();
  const materials = formData.get('materials')?.toString() || '[]';
  const nap = formData.get('nap')?.toString() || null;
  const seal_port = formData.get('seal_port')?.toString() || null;
  const mac = formData.get('mac')?.toString() || null;

  if (!ticketId) return { success: false, error: 'Ticket ID is required' };

  try {
    await sql`
      UPDATE tickets 
      SET 
        state = 'CERRADO',
        resolution_date = NOW(),
        resolution_materials = ${materials},
        nap = ${nap},
        seal_port = ${seal_port},
        mac_device = ${mac}
      WHERE id = ${ticketId}
    `;

    revalidatePath('/');
    revalidatePath(`/tickets/detail/${ticketId}`);
    
    return { success: true };
  } catch (error: any) {
    console.error('Error closing ticket:', error);
    return { success: false, error: error.message };
  }
}
