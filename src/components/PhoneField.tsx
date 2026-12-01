import React from 'react';
import { toNationalPhone } from '../utils/validation';

interface PhoneFieldProps {
  id: string;
  label?: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
}

/** Nomor WhatsApp Indonesia saja: kode negara +62 tetap, pengguna cukup mengetik 0812… atau 812… */
export function PhoneField({ id, label = 'Nomor WhatsApp aktif', value, error, onChange, onBlur }: PhoneFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-ink">{label}<span className="text-red-600" aria-hidden="true"> *</span></label>
      <div className="mt-1.5 flex gap-2">
        <span className="grid shrink-0 place-items-center rounded-xl border border-line bg-sand px-4 text-sm font-semibold text-navy" aria-label="Kode negara Indonesia">+62</span>
        <input id={id} type="tel" inputMode="tel" value={value} onChange={(e) => onChange(toNationalPhone(e.target.value))} onBlur={onBlur} placeholder="0812 3456 7890" autoComplete="tel-national" aria-required="true" aria-invalid={!!error} aria-describedby={error ? `${id}-err` : `${id}-hint`} className={`min-w-0 flex-1 rounded-xl border bg-white px-4 py-3 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-navy/15 ${error ? 'border-red-500' : 'border-line'}`} />
      </div>
      {error ?
      <p id={`${id}-err`} className="mt-1 text-xs text-red-600">{error}</p> :
      <p id={`${id}-hint`} className="mt-1 text-xs text-muted">Hanya nomor Indonesia (+62), mis. 0812 3456 7890.</p>}
    </div>);

}
