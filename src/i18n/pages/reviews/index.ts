import type { Locale } from '../../config';
import { en, type ReviewsCopy } from './en';
import { ptBR } from './pt-BR';
import { es } from './es';

export const reviews: Record<Locale, ReviewsCopy> = { en, 'pt-BR': ptBR, es };
