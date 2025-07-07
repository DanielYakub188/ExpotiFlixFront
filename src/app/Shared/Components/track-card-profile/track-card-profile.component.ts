import { Component, Input, ChangeDetectionStrategy, ViewChild } from '@angular/core';

import { CommonModule } from '@angular/common';


//Imports de material
import { MatDividerModule } from '@angular/material/divider';
import { MatListModule } from '@angular/material/list';
import { MatTableModule } from '@angular/material/table';
import { MatSortModule } from '@angular/material/sort';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { MatCard, MatCardModule } from '@angular/material/card';
import { MatTableDataSource } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
//Import interfaz
import { Track } from '../../Models/tracks';
import { TracksResponse } from '../../Models/track-response';

//Import Pipe
import { PipeDdMmYyyyPipe } from '../../Pipes/formato-dia-mes-año/pipe-dd-mm-yyyy.pipe';
import { RouterLink } from '@angular/router';
import { PlaylistTrackItem } from '../../Models/myplaylist-response';
import { AddNewFavoriteSongService } from '../../../Core/Services/General/AddPut/addNewFavoriteSong/AddNewFavoriteSong.service';
import { DeleteFavoriteSongService } from '../../../Core/Services/General/Delete/deleteFavoriteSong/DeleteFavoriteSong.service';
import { BreakpointObserver, BreakpointState } from '@angular/cdk/layout';
@Component({
  selector: 'app-track-card-profile',
  standalone: true,
  imports: [MatDividerModule, RouterLink, MatListModule, MatMenuModule, PipeDdMmYyyyPipe, MatTableModule, MatSortModule, MatPaginatorModule, MatButtonModule, MatCard, MatCardModule, MatIconModule],
  templateUrl: './track-card-profile.component.html',
  styleUrl: './track-card-profile.component.scss'
})
export class TrackCardProfileComponent {
  constructor(private addService: AddNewFavoriteSongService, private deleteService: DeleteFavoriteSongService,private breakpointObserver: BreakpointObserver) { }
  @Input() canciones: Track[] = [];
  @Input() tipo: string = "";
  displayedColumns: string[] = ['position', 'title', 'album', 'release', 'duration', '...'];


  @Input() favoritos: Boolean[] = [];
  //Paginador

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
          this.displayedColumns = ['position', 'title', 'album', 'duration', '...'];
        } else {
          // Desktop completo
          this.displayedColumns = ['position', 'title', 'album', 'release', 'duration', '...'];
        }
      });
    }

  getDuration(ms: number): string {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  }

  toggleFavorito(index: number, trackId: string): void {
    const isFav: Boolean = this.favoritos[index];

    if (isFav) {
      this.deleteService.deleteFavoriteSong(trackId).subscribe({
        next: () => {
          this.canciones.splice(index, 1);
          this.favoritos.splice(index, 1);
          this.canciones = [...this.canciones]; // Trigger change detection
          this.favoritos = [...this.favoritos];
        },
        error: (err) => console.error('Error removing favorite:', err),
      });
    } else {
      this.addService.addNewFavoriteSong(trackId).subscribe({
        next: () => {
          this.favoritos[index] = true;
          this.favoritos = [...this.favoritos]; // Trigger change detection (if needed)
        },
        error: (err) => console.error('Error adding favorite:', err),
      });
    }
  }

}
