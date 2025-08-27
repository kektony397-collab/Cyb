export enum Language {
  English = 'en',
  Hindi = 'hi',
  Gujarati = 'gu',
}

export type ThemeName = 'ocean' | 'sunset' | 'forest' | 'amethyst' | 'graphite';

export interface Theme {
  name: string;
  colors: Record<string, string>;
}

export type ThemeSet = Record<ThemeName, Theme>;


export interface TranslationSet {
  title: string;
  servicesTitle: string;
  services: {
    title: string;
    description: string;
  }[];
  rateListTitle: string;
  rateCategories: {
    name: string;
    items: {
      service: string;
      rate: string;
    }[];
  }[];
  paymentNotice: string;
  contactTitle: string;
  address: string;
  contactInfo: string;
  footerCredit: string;
}