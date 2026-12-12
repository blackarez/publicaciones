import type { CollectionEntry } from 'astro:content';

export function obtenerTituloNota(nota: CollectionEntry<'notas'>): string {
  const nombreArchivo =
    nota.filePath?.split(/[\\/]/).pop() ?? nota.id.split('/').pop();
  const tituloDesdeArchivo = nombreArchivo
    ?.replace(/\.md$/i, '')
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  return nota.data.titulo?.trim() || tituloDesdeArchivo || 'Sin título';
}
