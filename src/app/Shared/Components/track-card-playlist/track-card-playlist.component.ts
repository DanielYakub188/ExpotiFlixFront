import { Component, Input, ChangeDetectionStrategy, ViewChild, AfterViewInit} from '@angular/core';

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
@Component({
  selector: 'app-track-card-playlist',
  standalone: true,
  imports: [MatDividerModule,MatPaginator, FechaCortaPipePipe, RouterLink, MatListModule, MatMenuModule, PipeDdMmYyyyPipe, MatTableModule, MatSortModule, MatPaginatorModule, MatButtonModule, MatCard, MatCardModule, MatIconModule],
  templateUrl: './track-card-playlist.component.html',
  styleUrl: './track-card-playlist.component.scss'
})
export class TrackCardPlaylistComponent {

  @Input() canciones: PlaylistTrackItem[] = [];
  
  @Input() tipo: string = "";
  displayedColumns: string[] = ['position', 'title', 'album', 'added', 'duration', 'options'];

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
}
