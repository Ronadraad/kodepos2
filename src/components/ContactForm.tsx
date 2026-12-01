import React, { useState } from 'react';
import { CheckCircle2Icon } from 'lucide-react';
import { contactPurposes } from '../data/site';
import { openWhatsApp } from '../utils/whatsapp';
import { WhatsAppIcon } from './SocialIcons';
import { PhoneField } from './PhoneField';
import { validateName, validatePhone } from '../utils/validation';

interface ContactFormProps {
  defaultPurpose?: string;
  title?: string;
}

const inputCls =
'mt-1.5 w-full rounded-xl border bg-white px-4 py-3 text-sm text-ink focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/15';

export function ContactForm({ defaultPurpose = contactPurposes[0], title = 'Kirim pesan' }: ContactFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [purpose, setPurpose] = useState(defaultPurpose);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    const nameErr = validateName(name);
    if (nameErr) next.name = nameErr;
    const phoneRes = validatePhone(phone);
    if (phoneRes.error) next.phone = phoneRes.error;
    if (message.trim().length < 5) next.message = 'Tulis pesan singkat.';
    setErrors(next);
    if (Object.keys(next).length || !phoneRes.e164) return;
    openWhatsApp(`Halo Rona Draad, saya ${name.trim()} (${phoneRes.e164}).\nKeperluan: ${purpose}\n\n${message}`);
    setSent(true);
  };

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center rounded-3xl bg-white p-8 text-center">
        <CheckCircle2Icon className="h-12 w-12 text-gold-dark" />
        <h3 className="mt-3 font-display text-2xl text-navy">Pesan siap dikirim!</h3>
        <p className="mt-1 max-w-xs text-sm text-muted">WhatsApp sudah terbuka dengan pesanmu. Kami akan membalas di jam operasional.</p>
        <button type="button" onClick={() => {setSent(false);setMessage('');}} className="mt-5 text-sm font-semibold text-navy underline underline-offset-4">
          Kirim pesan lain
        </button>
      </div>);

  }

  return (
    <form onSubmit={submit} noValidate className="rounded-3xl bg-white p-6 sm:p-8">
      <h3 className="font-display text-2xl text-navy">{title}</h3>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="text-sm font-medium text-ink">Nama lengkap</label>
          <input id="cf-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className={`${inputCls} ${errors.name ? 'border-red-500' : 'border-line'}`} />
          {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
        </div>
        <div className="sm:col-span-2">
          <PhoneField id="cf-phone" value={phone} error={errors.phone}
          onChange={(v) => {setPhone(v);setErrors((er) => ({ ...er, phone: '' }));}} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="cf-purpose" className="text-sm font-medium text-ink">Keperluan</label>
          <select id="cf-purpose" value={purpose} onChange={(e) => setPurpose(e.target.value)} className={`${inputCls} border-line`}>
            {contactPurposes.map((p) => <option key={p}>{p}</option>)}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="cf-message" className="text-sm font-medium text-ink">Pesan</label>
          <textarea id="cf-message" rows={4} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Ceritakan kebutuhanmu…" className={`${inputCls} resize-none ${errors.message ? 'border-red-500' : 'border-line'}`} />
          {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}
        </div>
      </div>
      <button type="submit" className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-navy px-6 text-sm font-semibold text-cream transition-colors duration-150 hover:bg-navy-light sm:w-auto">
        <WhatsAppIcon className="h-4 w-4" />
        Kirim via WhatsApp
      </button>
    </form>);

}