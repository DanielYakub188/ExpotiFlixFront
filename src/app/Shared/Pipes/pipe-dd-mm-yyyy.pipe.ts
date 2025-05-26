import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'pipeDdMmYyyy',
  standalone: true
})
export class PipeDdMmYyyyPipe implements PipeTransform {

  transform(value: unknown, ...args: unknown[]): unknown {
    return null;
  }

}
