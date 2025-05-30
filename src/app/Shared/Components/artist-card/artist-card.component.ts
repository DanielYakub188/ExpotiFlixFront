import { CommonModule } from '@angular/common';
import { Component} from '@angular/core';
import { Input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';

import { SpotifyArtistsResponse,Artist,Image } from '../../Models/artists';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-artist-card',
  standalone: true,
  imports: [MatCardModule,CommonModule,RouterLink],
  templateUrl: './artist-card.component.html',
  styleUrl: './artist-card.component.scss'
})
export class ArtistCardComponent {

  @Input() artistas: Artist [] = [];
  @Input() tituloTexto: string = "";
}
