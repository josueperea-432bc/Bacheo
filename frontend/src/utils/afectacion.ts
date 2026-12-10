export function textoAfectacion(
  severidad: string,
): string {
  switch (severidad) {
    case 'Baja':
      return 'Leve';

    case 'Media':
      return 'Moderada';

    case 'Alta':
      return 'Crítica';

    default:
      return severidad;
  }
}
