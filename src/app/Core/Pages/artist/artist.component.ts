import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { GetSelectAlbumArtistTrackService } from '../../Services/General/Busquedas/Get-Select-Album-Artist-Track/Get-Select-Album-Artist-Track.service';
import { Artist } from '../../../Shared/Models/artists';
import { CompactNumberPipePipe } from '../../../Shared/Pipes/compact-number/compact-number-pipe.pipe';
@Component({
  selector: 'app-artist',
  standalone: true,
  imports: [MatCardModule, MatIconModule,CompactNumberPipePipe, CommonModule],
  templateUrl: './artist.component.html',
  styleUrl: './artist.component.scss'
})
export class ArtistComponent {
  constructor(private route: ActivatedRoute, private SelectQueryService: GetSelectAlbumArtistTrackService) { }
  artistId: string = '';
  resultadoArtist: Artist | null = null;
  ngOnInit() {
    this.recogerId();
    this.viewSelectedArtist()
  }
  recogerId() {
    this.route.paramMap.subscribe(parametro => {
      this.artistId = parametro.get('id') || '';
    })
  }
  viewSelectedArtist() {
    this.SelectQueryService.SelectQuery<Artist>('artists', this.artistId)?.subscribe({
      next: (res: Artist) => {
        this.resultadoArtist = res;
        console.log(this.resultadoArtist);
      },
      error: (err) => {
        console.error('Error al obtener el álbum:', err);
      }
    });
  }
}
