import React from 'react';
import { WhatsAppIcon } from './SocialIcons';
import { buildWhatsAppLink } from '../utils/whatsapp';

export function WhatsAppFloat() {
  return (
    <a
      href={buildWhatsAppLink('Halo Rona Draad, saya ingin bertanya tentang produk rajutan.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat WhatsApp Rona Draad"
      className="fixed bottom-5 right-5 z-30 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform duration-150 hover:scale-105 active:scale-95">
      
      <WhatsAppIcon className="h-7 w-7" />
    </a>);

}