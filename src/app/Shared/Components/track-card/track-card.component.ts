import { Component, Input,ChangeDetectionStrategy } from '@angular/core';

import { CommonModule } from '@angular/common';


//Imports de material
import {MatDividerModule} from '@angular/material/divider';
import {MatListModule} from '@angular/material/list';
import {MatTableModule} from '@angular/material/table';
import {MatSortModule } from '@angular/material/sort';
import {MatPaginatorModule } from '@angular/material/paginator';
import {MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatTableDataSource } from '@angular/material/table';
import { Track } from '../../Models/tracks';
import { MatIconModule } from '@angular/material/icon';

//Import Pipe
import { PipeDdMmYyyyPipe } from '../../Pipes/formato-dia-mes-año/pipe-dd-mm-yyyy.pipe';
import { RouterLink } from '@angular/router';
import { MatMenuModule } from '@angular/material/menu';
import { DeleteFavoriteSongService } from '../../../Core/Services/General/Delete/deleteFavoriteSong/DeleteFavoriteSong.service';
import { AddNewFavoriteSongService } from '../../../Core/Services/General/AddPut/addNewFavoriteSong/AddNewFavoriteSong.service';
@Component({
  selector: 'app-track-card',
  standalone: true,
  imports: [MatCardModule,MatMenuModule, RouterLink,MatIconModule,MatSortModule,PipeDdMmYyyyPipe,MatPaginatorModule,MatButtonModule,CommonModule,MatDividerModule,MatListModule,MatTableModule],
  templateUrl: './track-card.component.html',
  styleUrl: './track-card.component.scss'
})
export class TrackCardComponent {
  constructor (private deleteService:DeleteFavoriteSongService, private addService:AddNewFavoriteSongService){}
  @Input() canciones: Track[] = [];
  @Input() tipo : string = "";
  displayedColumns: string[] = ['position', 'title', 'album', 'release', 'duration','...'];
  
  @Input() favoritos: Boolean[] = [];
  isAnimating: boolean[] = [];
  
   toggleFavorito(index: number, trackId: string): void {
    const isFav: Boolean = this.favoritos[index];

    if (isFav) {
      this.deleteService.deleteFavoriteSong(trackId).subscribe({
        next: () => {
          (this.favoritos[index] = false)

          this.resetAnimation(index);
        },
        error: (err) => console.error('Error removing favorite:', err),

      });
    } else {
      this.addService.addNewFavoriteSong(trackId).subscribe({
        next: () => {
          (this.favoritos[index] = true)
          this.resetAnimation(index);
        },
        error: (err) => console.error('Error adding favorite:', err),
      });
    }
  }
  getDuration(ms: number): string {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  }
    resetAnimation(index: number) {
    setTimeout(() => {
      this.isAnimating[index] = false;
    }, 300); // Debe coincidir con la duración del CSS
  }
}
