import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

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
//Import interfaz
import { Track } from '../../Models/tracks';
import { TracksResponse } from '../../Models/track-response';

//Import Pipe
import { PipeDdMmYyyyPipe } from '../../Pipes/formato-dia-mes-año/pipe-dd-mm-yyyy.pipe';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-track-card-profile',
  standalone: true,
  imports: [MatDividerModule, RouterLink, MatListModule, MatMenuModule, PipeDdMmYyyyPipe, MatTableModule, MatSortModule, MatPaginatorModule, MatButtonModule, MatCard, MatCardModule, MatIconModule],
  templateUrl: './track-card-profile.component.html',
  styleUrl: './track-card-profile.component.scss'
})
export class TrackCardProfileComponent {

  @Input() canciones: Track[] = [];
  @Input() tipo: string = "";
  displayedColumns: string[] = ['position', 'title', 'album', 'release', 'duration', '...'];

  getDuration(ms: number): string {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  }
}
