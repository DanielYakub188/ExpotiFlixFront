import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'compactnumber',
   standalone: true
})
export class CompactNumberPipePipe implements PipeTransform {

  transform(value: number | null | undefined): string {
    if (value == null) return '';
    
    // Asegúrate de usar un locale que soporte compact notation
    return new Intl.NumberFormat('es-ES', {
      notation: 'compact',
      compactDisplay: 'short',
      maximumFractionDigits: 1
    }).format(value);
  }
}
