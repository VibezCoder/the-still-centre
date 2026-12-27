import type { EventEnquiryInput } from "./site-data";

export async function insertEventEnquiry(input: EventEnquiryInput) {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { error } = await supabaseAdmin.from("event_enquiries").insert({
    name: input.name,
    email: input.email,
    phone: input.phone,
    event_type: input.eventType,
    guest_count: input.guestCount,
    event_date: input.eventDate || null,
    message: input.message || null,
  });

  if (error) {
    console.error("Event enquiry could not be saved", error.message);
    throw new Error("We could not save your enquiry. Please try again or call the hotel.");
  }

  return { saved: true } as const;
}
