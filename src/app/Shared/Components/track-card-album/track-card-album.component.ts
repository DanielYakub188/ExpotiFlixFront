import { Component } from '@angular/core';
import { Input } from '@angular/core';
//Imports de material
import {MatDividerModule} from '@angular/material/divider';
import {MatListModule} from '@angular/material/list';
import {MatTableModule} from '@angular/material/table';
import {MatSortModule } from '@angular/material/sort';
import {MatPaginatorModule } from '@angular/material/paginator';
import {MatButtonModule } from '@angular/material/button';
import { MatCard, MatCardModule } from '@angular/material/card';
import { MatTableDataSource } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import {MatMenuModule} from '@angular/material/menu';
import { RouterLink } from '@angular/router';
//Import interfaz
import { Track } from '../../Models/tracks';
import { TracksResponse } from '../../Models/track-response';

//Import pipe
import { PipeDdMmYyyyPipe } from '../../Pipes/formato-dia-mes-año/pipe-dd-mm-yyyy.pipe';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-track-card-album',
  standalone: true,
  imports: [MatDividerModule,CommonModule,PipeDdMmYyyyPipe,MatListModule,RouterLink,MatMenuModule,MatTableModule,MatSortModule,MatPaginatorModule,MatButtonModule,MatCard,MatCardModule,MatIconModule],
  templateUrl: './track-card-album.component.html',
  styleUrl: './track-card-album.component.scss'
})
  
export class TrackCardAlbumComponent {
      @Input() canciones: Track[] = [];
      @Input() tipo : string = "";
      displayedColumns: string[] = ['position', 'title', 'saved', 'duration', '...'];

  
    getDuration(ms: number): string {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  }
}
