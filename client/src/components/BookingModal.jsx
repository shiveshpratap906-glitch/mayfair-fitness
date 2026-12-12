import { useEffect, useState } from 'react';
import { gym, plans } from '../config.js';

const today = () => new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);

export default function BookingModal({ initialPlan, onClose }) {
  const [form, setForm] = useState({ name: '', phone: '', plan: initialPlan || '', joiningDate: today() });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [onClose]);

  const check = () => {
    const e = {};
    if (form.name.trim().length < 2) e.name = 'Enter your name.';
    if (!/^(\+91)?[6-9]\d{9}$/.test(form.phone.replace(/[\s-]/g, ''))) e.phone = 'Enter a valid 10-digit mobile number.';
    if (!form.plan) e.plan = 'Choose a plan.';
    if (!form.joiningDate || form.joiningDate < today()) e.joiningDate = 'Choose today or a later date.';
    return e;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    const e = check();
    setErrors(e);
    if (Object.keys(e).length) return;
    setBusy(true);
    try { // Saving is best effort: the WhatsApp message opens even if the server is down.
      await fetch('/api/enquiries', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
    } catch { /* ignore */ }
    const msg = `Hello ${gym.name}, I want to join.\n\nName: ${form.name.trim()}\nPhone: ${form.phone.trim()}\nPlan: ${form.plan}\nJoining date: ${form.joiningDate}`;
    window.location.href = `https://wa.me/${gym.whatsapp}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <form className="modal" onSubmit={submit} noValidate role="dialog" aria-modal="true" aria-labelledby="bk-title">
        <button type="button" className="close" aria-label="Close" onClick={onClose}>×</button>
        <h2 id="bk-title">Book your membership</h2>
        <p className="muted">Fill in your details and we will open WhatsApp with your request ready to send.</p>
        <Field label="Name" error={errors.name}><input value={form.name} onChange={set('name')} autoComplete="name" /></Field>
        <Field label="Phone number" error={errors.phone}><input value={form.phone} onChange={set('phone')} inputMode="tel" autoComplete="tel" /></Field>
        <Field label="Membership plan" error={errors.plan}>
          <select value={form.plan} onChange={set('plan')}>
            <option value="">Select a plan</option>
            {plans.map((p) => <option key={p.name}>{p.name}</option>)}
          </select>
        </Field>
        <Field label="Joining date" error={errors.joiningDate}><input type="date" min={today()} value={form.joiningDate} onChange={set('joiningDate')} /></Field>
        <button className="btn full" disabled={busy}>{busy ? 'Opening WhatsApp…' : 'Send on WhatsApp'}</button>
      </form>
    </div>
  );
}

function Field({ label, error, children }) {
  return <label className="field"><span>{label}</span>{children}{error && <em role="alert">{error}</em>}</label>;
}
