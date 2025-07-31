import { Component, Input, ChangeDetectionStrategy, ViewChild, AfterViewInit } from '@angular/core';

import { CommonModule } from '@angular/common';

//Imports de material
import { MatDividerModule } from '@angular/material/divider';
import { MatListModule } from '@angular/material/list';
import { MatTableModule } from '@angular/material/table';
import { MatSort, MatSortModule } from '@angular/material/sort';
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
import { AddNewFavoriteSongService } from '../../../Core/Services/General/AddPut/addNewFavoriteSong/addNewFavoriteSong.service';
import { DeleteFavoriteSongService } from '../../../Core/Services/General/Delete/deleteFavoriteSong/deleteFavoriteSong.service';
import { BreakpointObserver, BreakpointState } from '@angular/cdk/layout';

@Component({
  selector: 'app-track-card-playlist',
  standalone: true,
  imports: [MatDividerModule, CommonModule, MatPaginator, FechaCortaPipePipe, RouterLink, MatListModule, MatMenuModule, PipeDdMmYyyyPipe, MatTableModule, MatSortModule, MatPaginatorModule, MatButtonModule, MatCard, MatCardModule, MatIconModule],
  templateUrl: './track-card-playlist.component.html',
  styleUrl: './track-card-playlist.component.scss'
})
export class TrackCardPlaylistComponent {
  constructor(private addService: AddNewFavoriteSongService, private deleteService: DeleteFavoriteSongService, private breakpointObserver: BreakpointObserver) { }
  @Input() canciones: PlaylistTrackItem[] = [];

  @Input() tipo: string = "";

  @Input() favoritos: Boolean[] = [];
  displayedColumns: string[] = ['position', 'title', 'album', 'added', 'duration', 'options'];
  isAnimating: boolean[] = [];
  //Paginador
  dataSource = new MatTableDataSource<PlaylistTrackItem>();

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  ngOnInit(): void {
    this.breakpointObserver.observe([
      '(max-width: 480px)',          // Móviles pequeños
      '(max-width: 767px)',          // Móviles grandes
      '(max-width: 1023px)',         // Tablets
      '(min-width: 1024px)'          // Desktop / Ultra
    ]).subscribe((state: BreakpointState) => {
      if (state.breakpoints['(max-width: 480px)']) {
        // Solo título y botones
        this.displayedColumns = ['position', 'title', 'options'];
      } else if (state.breakpoints['(max-width: 767px)']) {
        // Ocultar álbum y fecha
        this.displayedColumns = ['position', 'title', 'duration', 'options'];
      } else if (state.breakpoints['(max-width: 1023px)']) {
        // Ocultar fecha
        this.displayedColumns = ['position', 'title', 'album', 'duration', 'options'];
      } else {
        // Desktop completo
        this.displayedColumns = ['position', 'title', 'album', 'added', 'duration', 'options'];
      }
    });
  }
  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;

    this.dataSource.sort = this.sort;  // 👈 Añadir esto
    this.dataSource.sortingDataAccessor = (item, property) => {
      switch (property) {
        case 'title': return item.track.name;
        case 'album': return item.track.album.name;
        case 'duration': return item.track.duration_ms;
        case 'position': return this.dataSource.data.indexOf(item); // ordena por posición original
        default: return '';
      }
    };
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
