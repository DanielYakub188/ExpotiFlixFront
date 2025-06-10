import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { GetSelectAlbumArtistTrackService } from '../../Core/Services/General/Busquedas/Get-Select-Album-Artist-Track/Get-Select-Album-Artist-Track.service';
import { Album } from '../../Shared/Models/tracks';
import { MatIcon } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { PipeDdMmYyyyPipe } from '../../Shared/Pipes/formato-dia-mes-año/pipe-dd-mm-yyyy.pipe';
import { CommonModule, DatePipe } from '@angular/common';
import { Pipe } from '@angular/core';
import { CheckUsersAnyService } from '../../Core/Services/General/Busquedas/Check-User\'s-Any/Check-User\'s-Any.service';
import { TrackCardAlbumComponent } from '../../Shared/Components/track-card-album/track-card-album.component';
import { DurationPipePipe } from '../../Shared/Pipes/duration-time/durationPipe.pipe';
import { UnfollowServiceService } from '../../Core/Services/General/Delete/UnfollowService/UnfollowService.service';
import { FollowServiceService } from '../../Core/Services/General/AddPut/AddFollowArtistAlbumProfile/FollowService.service';
@Component({
  selector: 'app-album',
  standalone: true,
  imports: [MatIcon, RouterLink, DurationPipePipe, DatePipe, CommonModule, TrackCardAlbumComponent],
  templateUrl: './album.component.html',
  styleUrl: './album.component.scss'
})
export class AlbumComponent {
  constructor(private unfollowService:UnfollowServiceService, private followService: FollowServiceService,  private route: ActivatedRoute, private SelectQueryService: GetSelectAlbumArtistTrackService, private checkService: CheckUsersAnyService) { }
  albumId: string = '';
  resultadoAlbum: Album | null = null;
  tracksTopFavoritos: boolean[] = [];
  tipos =
    [
      'albums',
      'artists',
      'tracks'
    ];
  loSigo: boolean = false;
  totalTiempo: number = 0;
  ngOnInit() {
    this.recogerId();
    this.viewSelectedAlbum();
    this.checkSiSigoalAlbum();
  }

  viewSelectedAlbum() {
  this.SelectQueryService.SelectQuery<Album>('albums', this.albumId)?.subscribe({
    next: (res: Album) => {
      this.resultadoAlbum = res;

      const tracks = this.resultadoAlbum?.tracks?.items || [];

      // Obtener IDs de canciones
      const trackIds = tracks.map((track: { id: any; }) => track.id).filter(Boolean);

      // Calcular duración total del álbum
      this.totalTiempo = tracks.reduce((sum: any, track: { duration_ms: any; }) => sum + track.duration_ms, 0);

      // Verificar cuáles están en favoritos
      this.checkService.SelectQuery<boolean[]>('me/tracks/contains', {
        ids: trackIds.slice(0, 50) // máximo 50 por petición en la API de Spotify
      }).subscribe({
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
      console.error('Error al obtener el álbum:', err);
    }
  });
}
  checkSiSigoalAlbum() {
    this.checkService.SelectQuery<boolean[]>('me/albums/contains', {
      ids: this.albumId
    }).subscribe({
      next: (res: boolean[]) => {
        this.loSigo = res[0];
      },
      error: (err) => {
        console.error('Error verificando si sigues el álbum:', err);
      }
    });
  }

  recogerId() {
    this.route.paramMap.subscribe(parametro => {
      this.albumId = parametro.get('id') || '';
    })
  }
  followUnfollow() {
  const ids = [this.albumId];

  if (this.loSigo) {
    // Unfollow
    this.unfollowService.unfollow('albums', ids).subscribe({
      next: () => {
        this.loSigo = false;
      },
      error: (err) => {
        console.error('Error al dejar de seguir el álbum', err);
      }
    });
  } else {
    // Follow
    this.followService.follow('albums', ids).subscribe({
      next: () => {
        this.loSigo = true;
      },
      error: (err) => {
        console.error('Error al seguir el álbum', err);
      }
    });
  }
}

}

