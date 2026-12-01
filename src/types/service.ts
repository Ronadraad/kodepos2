export interface ServicePackage {
  name: string;
  price: string;
  note: string;
  features: string[];
}

export interface Service {
  slug: string;
  title: string;
  tagline: string;
  short: string;
  image: string;
  intro: string[];
  highlights: {label: string;value: string;}[];
  steps: {title: string;text: string;}[];
  packagesTitle: string;
  packages: ServicePackage[];
  faqs: {q: string;a: string;}[];
  purpose: string;
}

export interface WholesaleTier {
  name: string;
  min: number;
  max: number | null;
  discount: number;
}