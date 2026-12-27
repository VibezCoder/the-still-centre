import { useRef, useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ArrowUpRight } from "lucide-react";

import { saveEventEnquiry } from "@/lib/event-enquiries.functions";
import { eventEnquirySchema, eventTypes } from "@/lib/site-data";

export function EventEnquiryForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const saveEnquiry = useServerFn(saveEventEnquiry);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [guestCount, setGuestCount] = useState(40);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!formRef.current) return;
    setErrorMessage("");
    const values = new FormData(formRef.current);
    const parsed = eventEnquirySchema.safeParse({
      name: values.get("name"),
      email: values.get("email"),
      phone: values.get("phone"),
      eventType: values.get("eventType"),
      guestCount: Number(values.get("guestCount")),
      eventDate: values.get("eventDate") || "",
      message: values.get("message") || "",
    });
    if (!parsed.success) {
      setErrorMessage(parsed.error.issues[0]?.message ?? "Please check the details and try again.");
      return;
    }
    setSubmitting(true);
    try {
      await saveEnquiry({ data: parsed.data });
      setSubmitted(true);
      formRef.current.reset();
      setGuestCount(40);
    } catch {
      setErrorMessage("We couldn't save that just now. Please try again or call the hotel.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return <div className="form-success" role="status"><span className="success-mark">✓</span><h3>Thank you for thinking of Ayra.</h3><p>Your event enquiry has been saved. For anything time-sensitive, call the front desk at <a href="tel:+916366939031">+91 63 6693 9031</a>.</p><button type="button" className="text-link" onClick={() => setSubmitted(false)}>Send another enquiry <ArrowUpRight size={15} aria-hidden="true" /></button></div>;
  }

  return (
    <form className="event-form" ref={formRef} onSubmit={handleSubmit} noValidate>
      <div className="form-field-grid">
        <label className="form-field"><span>Your name</span><input autoComplete="name" name="name" required maxLength={100} placeholder="Name" /></label>
        <label className="form-field"><span>Email address</span><input autoComplete="email" name="email" type="email" required maxLength={254} placeholder="you@example.com" /></label>
        <label className="form-field"><span>Phone number</span><input autoComplete="tel" name="phone" type="tel" required maxLength={30} placeholder="+91" /></label>
        <label className="form-field"><span>Preferred date <small>optional</small></span><input name="eventDate" type="date" /></label>
      </div>
      <fieldset className="event-type-field"><legend>What are you planning?</legend><div className="event-type-options">{eventTypes.map((type, index) => <label className="event-type-option" key={type}><input type="radio" name="eventType" value={type} defaultChecked={index === 0} /><span>{type}</span></label>)}</div></fieldset>
      <div className="guest-slider-heading"><label htmlFor="guestCount">How many guests?</label><output htmlFor="guestCount">{guestCount} <small>guests</small></output></div>
      <input className="guest-slider" id="guestCount" name="guestCount" type="range" min="1" max="150" value={guestCount} onChange={(event) => setGuestCount(Number(event.target.value))} aria-label="Number of guests" />
      <label className="form-field form-message"><span>A little more about the gathering <small>optional</small></span><textarea name="message" rows={3} maxLength={1200} placeholder="Anything you’d like us to know?" /></label>
      {errorMessage && <p className="form-error" role="alert">{errorMessage}</p>}
      <div className="form-submit-row"><p>We’ll keep your details with the hotel team.</p><button type="submit" className="button-dark" disabled={submitting}>{submitting ? "Sending…" : "Send enquiry"}<ArrowUpRight size={16} aria-hidden="true" /></button></div>
    </form>
  );
}
