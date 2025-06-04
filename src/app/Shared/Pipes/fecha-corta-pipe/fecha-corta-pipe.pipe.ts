import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  standalone:true,
  name: 'fechacortaes'
})
export class FechaCortaPipePipe implements PipeTransform {

  transform(value: string): string {
    if (!value) return '';

    const fecha = new Date(value);
    const opciones: Intl.DateTimeFormatOptions = {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    };

    // Formato en español (por defecto puede venir en inglés)
    return fecha.toLocaleDateString('es-ES', opciones);
  }

}
