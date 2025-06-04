import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  standalone:true,
  name: 'defaultimage'
})
export class DefaultImagePipe implements PipeTransform {

  transform(value: string | null | undefined, fallback: string = 'https://demofree.sirv.com/nope-not-here.jpg'): string {
    if (!value || value.trim() === '') {
      return fallback;
    }
    return value;
  }

}
