export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  date: string;
}

/**
 * Aucun témoignage fictif : seuls les retours clients vérifiés et autorisés
 * par écrit seront publiés ici.
 */
export const testimonials: Testimonial[] = [];
