import type { Hall8, Klossar, Kropp8, Kropp8Visad, Sort8, Steg8 } from './typer';

export const SORT: Record<Sort8, string>;
export const FRAGA: Record<Sort8, (q: Kropp8Visad) => string>;
export const HJALP: Record<Sort8, (q: Kropp8Visad) => string>;
export const HALL: Record<Hall8, string>;
/** Brädet som svg. n: -1 är frågan, annars steget i förklaringen (kräver hela uppgiften). t går från 0 till 1. */
export function brade(q: Kropp8Visad | Kropp8, n?: number, t?: number, valt?: number | null): string;
/** Svarets bild som svg, eller null när svaret är ett tal eller en kropp på brädet. */
export function altBild(q: Kropp8Visad, i: number): string | null;
export function steg(q: Kropp8, valt?: number | null): Steg8[];
export function felText(q: Kropp8, i: number): string;
export function vyC(h: number[][], hall: Hall8, H: number): Klossar;
