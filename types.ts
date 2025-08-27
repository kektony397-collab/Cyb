
export enum Language {
  English = 'en',
  Hindi = 'hi',
  Gujarati = 'gu',
}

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
  footerCredit: string;
}
