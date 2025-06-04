import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CompactNumberPipePipe } from '../../../Shared/Pipes/compact-number/compact-number-pipe.pipe';
//Import services
import { GetSelectAlbumArtistTrackService } from '../../Services/General/Busquedas/Get-Select-Album-Artist-Track/Get-Select-Album-Artist-Track.service';
import { Artist } from '../../../Shared/Models/artists';
import { CheckUsersAnyService } from '../../Services/General/Busquedas/Check-User\'s-Any/Check-User\'s-Any.service';

//Import componentes
import { TrackCardComponent } from '../../../Shared/Components/track-card/track-card.component';
import { TrackCardProfileComponent } from '../../../Shared/Components/track-card-profile/track-card-profile.component';
import { AlbumCardComponent } from '../../../Shared/Components/album-card/album-card.component';
import { ArtistCardComponent } from '../../../Shared/Components/artist-card/artist-card.component';
//Import interfaces
import { Album, AlbumResponse, Track } from '../../../Shared/Models/tracks';
@Component({
  selector: 'app-artist',
  standalone: true,
  imports: [MatCardModule, MatIconModule, CompactNumberPipePipe, CommonModule,TrackCardProfileComponent,AlbumCardComponent,ArtistCardComponent],
  templateUrl: './artist.component.html',
  styleUrl: './artist.component.scss'
})
export class ArtistComponent {
  constructor(private route: ActivatedRoute, private SelectQueryService: GetSelectAlbumArtistTrackService, private CheckService: CheckUsersAnyService) { }
  artistId: string = '';
  resultadoArtist: Artist | null = null;
  loSigo: boolean = true;
  resultadoTopArtistTracks: Track[] = [];
  resultadoAlbumsArtista: Album[]=[];
  resultadoArtistasRelacionados:Artist[]=[];
  ngOnInit() {
    this.recogerId();
  }
recogerId() {
  this.route.paramMap.subscribe(parametro => {
    this.artistId = parametro.get('id') || '';

    // ✅ Llamar aquí cuando ya tienes el ID
    this.viewSelectedArtist();
    this.checkSiSigoalArtista();
    this.getTopTracks();
    this.getArtistAlbums();
  });
}

  viewSelectedArtist() {
    this.SelectQueryService.SelectQuery<Artist>('artists', this.artistId)?.subscribe({
      next: (res: Artist) => {
        this.resultadoArtist = res;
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
      },
      error: (err) => {
        console.error('Error verificando si sigue al usuario:', err);
      }
    });
  }
  getTopTracks() {
    this.CheckService.SelectQuery<{ tracks: Track[] }>(
      `artists/${this.artistId}/top-tracks`
    ).subscribe({
      next: (res) => {
        this.resultadoTopArtistTracks = res.tracks.slice(0,5);
      },
      error: (err) => {
        console.error('Error al obtener top tracks con CheckService:', err);
      }
    });
  }
getArtistAlbums() {
  const path = `artists/${this.artistId}/albums`;

  this.CheckService.SelectQuery<AlbumResponse>(path, {
    include_groups: 'album,single,appears_on,compilation',
    market: 'ES', // Puedes ajustar esto al país que prefieras
    limit: '15'
  }).subscribe({
    next: (res: AlbumResponse) => {
      this.resultadoAlbumsArtista = res.items;
      // Puedes guardar los álbumes si quieres mostrarlos:
      // this.artistAlbums = res.items;
    },
    error: (err) => {
      console.error('Error al obtener los álbumes del artista:', err);
    }
  });
}
}
