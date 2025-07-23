import { Component, Input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { CommonModule } from '@angular/common';
import { Album } from '../../Models/tracks';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-album-card',
  standalone: true,
  imports: [MatCardModule, CommonModule, RouterLink],
  templateUrl: './album-card.component.html',
  styleUrl: './album-card.component.scss'
})
export class AlbumCardComponent {

  @Input() albums: Album[] = []
  @Input() type: string = "";
}
