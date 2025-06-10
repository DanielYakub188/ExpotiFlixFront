import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CompactNumberPipePipe } from '../../Shared/Pipes/compact-number/compact-number-pipe.pipe';
//Import services
import { GetSelectAlbumArtistTrackService } from '../../Core/Services/General/Busquedas/Get-Select-Album-Artist-Track/Get-Select-Album-Artist-Track.service';
import { Artist } from '../../Shared/Models/artists';
import { CheckUsersAnyService } from '../../Core/Services/General/Busquedas/Check-User\'s-Any/Check-User\'s-Any.service';

//Import componentes
import { TrackCardComponent } from '../../Shared/Components/track-card/track-card.component';
import { TrackCardProfileComponent } from '../../Shared/Components/track-card-profile/track-card-profile.component';
import { AlbumCardComponent } from '../../Shared/Components/album-card/album-card.component';
import { ArtistCardComponent } from '../../Shared/Components/artist-card/artist-card.component';
//Import interfaces
import { Album, AlbumResponse, Track } from '../../Shared/Models/tracks';
import { UnfollowServiceService } from '../../Core/Services/General/Delete/UnfollowService/UnfollowService.service';
import { FollowServiceService } from '../../Core/Services/General/AddPut/AddFollowArtistAlbumProfile/FollowService.service';
@Component({
  selector: 'app-artist',
  standalone: true,
  imports: [MatCardModule, MatIconModule, CompactNumberPipePipe, TrackCardComponent, CommonModule, AlbumCardComponent, TrackCardComponent],
  templateUrl: './artist.component.html',
  styleUrl: './artist.component.scss'
})
export class ArtistComponent {
  constructor(private unfollowService:UnfollowServiceService, private followService: FollowServiceService,private route: ActivatedRoute, private SelectQueryService: GetSelectAlbumArtistTrackService, private CheckService: CheckUsersAnyService) { }

  artistId: string = '';
  resultadoArtist: Artist | null = null;
  loSigo: boolean = true;
  resultadoTopArtistTracks: Track[] = [];
  resultadoAlbumsArtista: Album[] = [];
  resultadoArtistasRelacionados: Artist[] = [];
  tracksTopFavoritos: boolean[] = []; // ✅ Nueva propiedad

  ngOnInit() {
    this.recogerId();
  }

  recogerId() {
    this.route.paramMap.subscribe(parametro => {
      this.artistId = parametro.get('id') || '';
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
        console.error('Error al obtener el artista:', err);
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
        console.error('Error verificando si sigue al artista:', err);
      }
    });
  }

  getTopTracks() {
  this.CheckService.SelectQuery<{ tracks: Track[] }>(`artists/${this.artistId}/top-tracks`, {
    market: 'ES' // Puedes personalizar el mercado si es necesario
  }).subscribe({
    next: (res) => {
      this.resultadoTopArtistTracks = res.tracks.slice(0, 5);

      // Obtener IDs de canciones
      const trackIds = this.resultadoTopArtistTracks.map(track => track.id).filter(Boolean);

      // Crear la query string correcta
      const idsParam = trackIds.slice(0, 50).join(',');
      const path = `me/tracks/contains?ids=${idsParam}`;

      // Consultar favoritos
      this.CheckService.SelectQuery<boolean[]>(path).subscribe({
        next: (favoritos: boolean[]) => {
          this.tracksTopFavoritos = favoritos;
          console.log('Favoritos:', favoritos);
        },
        error: err => {
          console.error('Error al comprobar favoritos', err);
        }
      });
    },
    error: (err) => {
      console.error('Error al obtener top tracks del artista:', err);
    }
  });
}


  getArtistAlbums() {
    const path = `artists/${this.artistId}/albums`;

    this.CheckService.SelectQuery<AlbumResponse>(path, {
      include_groups: 'album,single,appears_on,compilation',
      market: 'ES',
      limit: '15'
    }).subscribe({
      next: (res: AlbumResponse) => {
        this.resultadoAlbumsArtista = res.items;
      },
      error: (err) => {
        console.error('Error al obtener los álbumes del artista:', err);
      }
    });
  }
  followUnfollow() {
  const ids = [this.artistId];

  if (this.loSigo) {
    // Unfollow
    this.unfollowService.unfollow('artist', ids).subscribe({
      next: () => {
        this.loSigo = false;
      },
      error: (err) => {
        console.error('Error al dejar de seguir el artista', err);
      }
    });
  } else {
    // Follow
    this.followService.follow('artist', ids).subscribe({
      next: () => {
        this.loSigo = true;
      },
      error: (err) => {
        console.error('Error al seguir el artista', err);
      }
    });
  }
}
}

