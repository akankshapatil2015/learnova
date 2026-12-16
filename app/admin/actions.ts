"use server";

import { refresh } from "next/cache";
import { z } from "zod";
import { setEnquiryStatus, STATUSES } from "@/lib/admin/enquiries";

const statusUpdate = z.object({
  id: z.uuid(),
  status: z.enum(STATUSES),
});

/** Changes an enquiry's status. setEnquiryStatus() verifies the admin session itself. */
export async function updateEnquiryStatus(formData: FormData): Promise<void> {
  const parsed = statusUpdate.safeParse({ id: formData.get("id"), status: formData.get("status") });
  if (!parsed.success) throw new Error("Invalid status update");

  await setEnquiryStatus(parsed.data.id, parsed.data.status);
  refresh();
}
