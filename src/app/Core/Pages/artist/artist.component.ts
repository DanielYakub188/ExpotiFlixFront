import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { GetSelectAlbumArtistTrackService } from '../../Services/General/Busquedas/Get-Select-Album-Artist-Track/Get-Select-Album-Artist-Track.service';
import { Artist } from '../../../Shared/Models/artists';
import { CompactNumberPipePipe } from '../../../Shared/Pipes/compact-number/compact-number-pipe.pipe';
import { CheckUsersAnyService } from '../../Services/General/Busquedas/Check-User\'s-Any/Check-User\'s-Any.service';
@Component({
  selector: 'app-artist',
  standalone: true,
  imports: [MatCardModule, MatIconModule, CompactNumberPipePipe, CommonModule],
  templateUrl: './artist.component.html',
  styleUrl: './artist.component.scss'
})
export class ArtistComponent {
  constructor(private route: ActivatedRoute, private SelectQueryService: GetSelectAlbumArtistTrackService, private CheckService: CheckUsersAnyService) { }
  artistId: string = '';
  resultadoArtist: Artist | null = null;
  loSigo: boolean = true;
  ngOnInit() {
    this.recogerId();
    this.viewSelectedArtist()
    this.checkSiSigoalArtista();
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
  checkSiSigoalArtista() {
    this.CheckService.SelectQuery<boolean[]>('me/following/contains', {
      type: 'artist',
      ids: this.artistId
    }).subscribe({
      next: (res: boolean[]) => {
        this.loSigo = res[0];
        console.log(this.loSigo)
      },
      error: (err) => {
        console.error('Error verificando si sigue al usuario:', err);
      }
    });
  }
}
