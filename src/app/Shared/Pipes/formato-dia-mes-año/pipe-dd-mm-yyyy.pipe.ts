import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'fechaCorta',
  standalone: true
})
export class PipeDdMmYyyyPipe implements PipeTransform {

transform(value: string): string {
    if (!value) return 'Fecha no disponible';

    const [year, month, day] = value.split('-');
    if (!day || !month || !year) return value;

    return `${day}-${month}-${year}`;
  }

}
