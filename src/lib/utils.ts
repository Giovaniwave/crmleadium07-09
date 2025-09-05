
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import type { LeadStatus } from "@/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const leadStatuses: LeadStatus[] = [
  'Novo',
  'Em Contato',
  'Em Negociação',
  'Contratado',
  'Remarketing',
  'Finalizado',
];
