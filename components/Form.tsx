"use client";

import { FormEvent, useState } from "react";

type Kind = "visit" | "prayer" | "bible-study" | "contact";

export function SmartForm({ kind }: { kind: Kind }) {
  const [state, setState] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("sending");
    const form = new FormData(event.currentTarget);
    const data = Object.fromEntries(form.entries()) as Record<string, FormDataEntryValue>;
    const payload: Record<string, unknown> = { ...data, formType: kind };
    if (kind === "visit") payload.partySize = Number(data.partySize || 1);
    if (kind === "prayer") payload.contactMe = data.contactMe === "on";

    try {
      const response = await fetch("/api/forms", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Unable to submit form.");
      setMessage(result.message || "Received."); setState("success"); event.currentTarget.reset();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to submit form."); setState("error");
    }
  }

  const common = (<><label>Name<input name="name" autoComplete="name" required minLength={2}/></label><label className="honeypot" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label></>);

  return (
    <form className="smart-form" onSubmit={submit} aria-describedby="form-status">
      {common}
      {kind === "visit" && <>
        <div className="form-row"><label>Email<input type="email" name="email" autoComplete="email" /></label><label>Phone<input name="phone" autoComplete="tel" /></label></div>
        <div className="form-row"><label>Preferred service<select name="preferredService" defaultValue="sun-am"><option value="sun-am">Sunday · 10:00 AM</option><option value="sun-pm">Sunday · 6:00 PM</option><option value="wed">Wednesday · 7:00 PM</option></select></label><label>Party size<input type="number" min="1" max="30" name="partySize" defaultValue="1" /></label></div>
        <label>Children / family notes<textarea name="children" rows={3} /></label><label>Language preference<input name="language" /></label><label>Accessibility needs<textarea name="accessibility" rows={3} /></label><label>Questions<textarea name="questions" rows={4} /></label>
      </>}
      {kind === "prayer" && <>
        <label>Email (optional)<input type="email" name="email" autoComplete="email" /></label>
        <fieldset><legend>Privacy level</legend><label className="choice"><input type="radio" name="privacy" value="private" defaultChecked /> Private — prayer team only</label><label className="choice"><input type="radio" name="privacy" value="public" /> Public — prayer room</label><label className="choice"><input type="radio" name="privacy" value="everyone" /> Everyone — may be shared with the congregation / livestream</label></fieldset>
        <label>Prayer request<textarea name="request" required minLength={5} rows={7} /></label><label className="choice"><input type="checkbox" name="contactMe" /> I would like someone to contact me.</label>
      </>}
      {kind === "bible-study" && <>
        <div className="form-row"><label>Phone<input name="phone" autoComplete="tel" required minLength={7} /></label><label>Email (optional)<input type="email" name="email" autoComplete="email" /></label></div>
        <label>City<input name="city" required defaultValue="Wichita" /></label><label>Preferred contact<select name="preferredContact" defaultValue="text"><option value="text">Text</option><option value="phone">Phone</option><option value="email">Email</option></select></label><label>General availability<textarea name="availability" rows={3} /></label><label>Notes or questions<textarea name="notes" rows={4} /></label>
      </>}
      {kind === "contact" && <><label>Email<input type="email" name="email" autoComplete="email" required /></label><label>Message<textarea name="message" required minLength={5} rows={7} /></label></>}
      <button className="button" type="submit" disabled={state === "sending"}>{state === "sending" ? "Sending…" : kind === "prayer" ? "Submit Prayer Request" : kind === "bible-study" ? "Request a Bible Study" : kind === "visit" ? "Let Us Know You're Coming" : "Send Message"}</button>
      <p id="form-status" className={`form-status ${state}`} aria-live="polite">{message}</p>
    </form>
  );
}
