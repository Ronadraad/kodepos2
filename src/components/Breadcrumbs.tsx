import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRightIcon } from 'lucide-react';

export interface Crumb {
  label: string;
  to?: string;
}

export function Breadcrumbs({ items }: {items: Crumb[];}) {
  return (
    <nav aria-label="Breadcrumb" className="mx-auto max-w-7xl px-5 pt-6 sm:px-8">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
        <li>
          <Link to="/" className="transition-colors duration-150 hover:text-navy">
            Beranda
          </Link>
        </li>
        {items.map((c) =>
        <li key={c.label} className="flex items-center gap-1.5">
            <ChevronRightIcon className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
            {c.to ?
          <Link to={c.to} className="transition-colors duration-150 hover:text-navy">
                {c.label}
              </Link> :

          <span aria-current="page" className="font-medium text-navy">
                {c.label}
              </span>
          }
          </li>
        )}
      </ol>
    </nav>);

}