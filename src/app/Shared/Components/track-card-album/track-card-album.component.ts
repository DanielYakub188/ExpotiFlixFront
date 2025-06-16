import { Component } from '@angular/core';
import { Input } from '@angular/core';
//Imports de material
import { MatDividerModule } from '@angular/material/divider';
import { MatListModule } from '@angular/material/list';
import { MatTableModule } from '@angular/material/table';
import { MatSortModule } from '@angular/material/sort';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { MatCard, MatCardModule } from '@angular/material/card';
import { MatTableDataSource } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { RouterLink } from '@angular/router';
//Import interfaz
import { Track } from '../../Models/tracks';
import { TracksResponse } from '../../Models/track-response';

//Import pipe
import { PipeDdMmYyyyPipe } from '../../Pipes/formato-dia-mes-año/pipe-dd-mm-yyyy.pipe';
import { CommonModule } from '@angular/common';
import { DeleteFavoriteSongService } from '../../../Core/Services/General/Delete/deleteFavoriteSong/DeleteFavoriteSong.service';
import { AddNewFavoriteSongService } from '../../../Core/Services/General/AddPut/addNewFavoriteSong/AddNewFavoriteSong.service';
import { BreakpointObserver, BreakpointState } from '@angular/cdk/layout';
@Component({
  selector: 'app-track-card-album',
  standalone: true,
  imports: [MatDividerModule, CommonModule, PipeDdMmYyyyPipe, MatListModule, RouterLink, MatMenuModule, MatTableModule, MatSortModule, MatPaginatorModule, MatButtonModule, MatCard, MatCardModule, MatIconModule],
  templateUrl: './track-card-album.component.html',
  styleUrl: './track-card-album.component.scss'
})

export class TrackCardAlbumComponent {
  constructor(private deleteService: DeleteFavoriteSongService, private addService: AddNewFavoriteSongService, private breakpointObserver: BreakpointObserver) { }
  @Input() canciones: Track[] = [];
  @Input() tipo: string = "";
  @Input() favoritos: Boolean[] = [];

  displayedColumns: string[] = ['position', 'title', 'duration', '...'];

  isAnimating: boolean[] = [];
  ngOnInit(): void {
    this.breakpointObserver.observe([
      '(max-width: 480px)',          // Móviles pequeños
      '(max-width: 767px)',          // Móviles grandes
      '(max-width: 1023px)',         // Tablets
      '(min-width: 1024px)'          // Desktop / Ultra
    ]).subscribe((state: BreakpointState) => {
      if (state.breakpoints['(max-width: 480px)']) {
        // Solo título y botones
        this.displayedColumns = ['position', 'title', '...'];
      } else if (state.breakpoints['(max-width: 767px)']) {
        // Ocultar álbum y fecha
        this.displayedColumns = ['position', 'title', 'duration', '...'];
      } else if (state.breakpoints['(max-width: 1023px)']) {
        // Ocultar fecha
        this.displayedColumns = ['position', 'title', 'duration', '...'];
      } else {
        // Desktop completo
        this.displayedColumns = ['position','title','duration', '...'];
      }
    });
  }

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
