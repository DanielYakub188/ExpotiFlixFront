import { Component, Input, ChangeDetectionStrategy, ViewChild, AfterViewInit } from '@angular/core';

import { CommonModule } from '@angular/common';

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
import { MatPaginator } from '@angular/material/paginator';
//Import interfaz
import { Track } from '../../Models/tracks';
import { TracksResponse } from '../../Models/track-response';

//Import Pipe
import { PipeDdMmYyyyPipe } from '../../Pipes/formato-dia-mes-año/pipe-dd-mm-yyyy.pipe';
import { RouterLink } from '@angular/router';
import { PlaylistTrackItem } from '../../Models/myplaylist-response';
import { FechaCortaPipePipe } from '../../Pipes/fecha-corta-pipe/fecha-corta-pipe.pipe';
import { SpotifyService } from '../../../Core/Services/Spotify/spotify.service';
import { AddNewFavoriteSongService } from '../../../Core/Services/General/AddPut/addNewFavoriteSong/AddNewFavoriteSong.service';
import { DeleteFavoriteSongService } from '../../../Core/Services/General/Delete/deleteFavoriteSong/DeleteFavoriteSong.service';

@Component({
  selector: 'app-track-card-playlist',
  standalone: true,
  imports: [MatDividerModule, CommonModule, MatPaginator, FechaCortaPipePipe, RouterLink, MatListModule, MatMenuModule, PipeDdMmYyyyPipe, MatTableModule, MatSortModule, MatPaginatorModule, MatButtonModule, MatCard, MatCardModule, MatIconModule],
  templateUrl: './track-card-playlist.component.html',
  styleUrl: './track-card-playlist.component.scss'
})
export class TrackCardPlaylistComponent {
  constructor( private addService: AddNewFavoriteSongService, private deleteService: DeleteFavoriteSongService) { }
  @Input() canciones: PlaylistTrackItem[] = [];

  @Input() tipo: string = "";

  @Input() favoritos: Boolean[] = [];
  displayedColumns: string[] = ['position', 'title', 'album', 'added', 'duration', 'options'];
  isAnimating: boolean[] = [];
  //Paginador
  dataSource = new MatTableDataSource<PlaylistTrackItem>();

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
  }

  ngOnChanges() {
    if (this.canciones) {
      this.dataSource.data = this.canciones;
    }
  }
  //Paginador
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
  resetAnimation(index: number) {
    setTimeout(() => {
      this.isAnimating[index] = false;
    }, 300); // Debe coincidir con la duración del CSS
  }
}
