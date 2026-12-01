import React from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { legal } from '../data/about';

export function Legal({ type }: {type: 'privacy' | 'terms';}) {
  const doc = legal[type];
  return (
    <>
      <Breadcrumbs items={[{ label: doc.title }]} />
      <article className="mx-auto max-w-3xl px-5 pb-20 pt-8 sm:px-8">
        <h1 className="font-display text-4xl text-navy sm:text-5xl">{doc.title}</h1>
        <p className="mt-2 text-sm text-muted">Terakhir diperbarui {doc.updated}</p>
        <div className="mt-10 space-y-8">
          {doc.sections.map((s, i) =>
          <section key={s.heading}>
              <h2 className="text-lg font-semibold text-navy">{i + 1}. {s.heading}</h2>
              <p className="mt-2 leading-relaxed text-muted">{s.body}</p>
            </section>
          )}
        </div>
      </article>
    </>);

}