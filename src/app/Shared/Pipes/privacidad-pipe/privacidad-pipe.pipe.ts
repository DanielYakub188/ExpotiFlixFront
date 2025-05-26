import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'privacidad',
  standalone: true
})
export class PrivacidadPipePipe implements PipeTransform {

  transform(value: boolean | null | undefined): string {
    if (value === true) return 'Pública';
    if (value === false) return 'Privada';
    return 'Desconocida';
  }

}
