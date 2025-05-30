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
@Component({
  selector: 'app-track-card',
  standalone: true,
  imports: [MatCardModule,RouterLink,MatIconModule,MatSortModule,PipeDdMmYyyyPipe,MatPaginatorModule,MatButtonModule,CommonModule,MatDividerModule,MatListModule,MatTableModule],
  templateUrl: './track-card.component.html',
  styleUrl: './track-card.component.scss'
})
export class TrackCardComponent {

  @Input() canciones: Track[] = [];
  @Input() tipo : string = "";
  displayedColumns: string[] = ['position', 'title', 'album', 'release', 'duration'];

  getDuration(ms: number): string {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  }
}
