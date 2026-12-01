import React from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ContactSection } from '../components/ContactSection';

export function Contact() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Kontak' }]} />
      <div className="-mt-6">
        <ContactSection headingLevel="h1" />
      </div>
    </>);

}