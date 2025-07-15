import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CompactNumberPipePipe } from '../../Shared/Pipes/compact-number/compact-number-pipe.pipe';
//Import services
import { GetSelectAlbumArtistTrackService } from '../../Core/Services/General/Busquedas/Get-Select-Album-Artist-Track/Get-Select-Album-Artist-Track.service';

import { CheckUsersAnyService } from '../../Core/Services/General/Busquedas/Check-User\'s-Any/Check-User\'s-Any.service';

//Import componentes
import { TrackCardComponent } from '../../Shared/Components/track-card/track-card.component';
import { TrackCardProfileComponent } from '../../Shared/Components/track-card-profile/track-card-profile.component';
import { AlbumCardComponent } from '../../Shared/Components/album-card/album-card.component';
import { ArtistCardComponent } from '../../Shared/Components/artist-card/artist-card.component';

//Import interfaces
import { Artist } from '../../Shared/Models/artists';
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
  constructor(private unfollowService: UnfollowServiceService, private followService: FollowServiceService, private route: ActivatedRoute, private SelectQueryService: GetSelectAlbumArtistTrackService, private CheckService: CheckUsersAnyService) { }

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
    this.SelectQueryService.getArtistInfo(this.artistId).subscribe({
      next: (res: Artist) => {
        this.resultadoArtist = res;
      },
      error: (err) => {
        console.error('Error al obtener el artista:', err);
      }
    });
  }

  checkSiSigoalArtista() {
    this.CheckService.checkIfFollowing('artist', [this.artistId]).subscribe({
      next: (res: boolean[]) => {
        this.loSigo = res[0];
      },
      error: (err) => {
        console.error('Error verificando si sigue al artista:', err);
      }
    });
  }

  getTopTracks() {
  this.SelectQueryService.getArtistTopTracks(this.artistId).subscribe({
    next: (res) => {
      this.resultadoTopArtistTracks = res.tracks.slice(0, 5);

      // Obtener IDs de canciones
      const trackIds = this.resultadoTopArtistTracks.map(track => track.id).filter(Boolean);

      // Crear la query string correcta
      const idsParam = trackIds.slice(0, 50).join(',');

      // Verificar cuáles están en favoritos
      this.CheckService.checkFavoritas(trackIds.slice(0, 50)).subscribe({
        next: (res: boolean[]) => {
          this.tracksTopFavoritos = res;
          console.log(res);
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

    this.SelectQueryService.getArtistAlbums(this.artistId).subscribe({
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

