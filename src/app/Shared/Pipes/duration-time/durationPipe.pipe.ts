import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  standalone:true,
  name: 'duration'
})
export class DurationPipePipe implements PipeTransform {

  transform(milliseconds: number): string {
    if (!milliseconds || milliseconds < 0) return '0 min';

    const totalSeconds = Math.floor(milliseconds / 1000);
    const totalMinutes = Math.floor(totalSeconds / 60);
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;

    if (hours > 0) {
      return `${hours} h ${minutes} min`;
    } else {
      return `${minutes} min`;
    }
  }

}
