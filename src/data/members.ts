// Directorio de la comunidad. Solo se añade a alguien que haya enviado la ficha
// (/comunidad/ficha/) y autorizado la publicación. Guarda ese correo.
// La foto va en public/img/miembros/ (cuadrada, WebP, sin metadatos).

export interface Member {
  firstName: string;
  lastName: string;
  company: string;
  sector: string;
  description: string;
  services: string[];
  /** Ruta desde public, p. ej. '/img/miembros/nombre-apellido.webp'. */
  photo: string;
  web?: string;
  linkedin?: string;
}

export const MEMBERS: Member[] = [];
