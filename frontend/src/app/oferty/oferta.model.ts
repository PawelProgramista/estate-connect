export type StatusOferty = 'AKTYWNA' | 'SPRZEDANA';

export interface Oferta {
  id: number;
  tytul: string;
  miasto: string;
  dzielnica: string;
  ulica: string;
  powierzchnia: number;
  cena: number;
  liczbaPokoi: number;
  opis: string;
  status: StatusOferty;
  dataDodania: string;
}
