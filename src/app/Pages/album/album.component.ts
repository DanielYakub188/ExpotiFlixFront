import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { GetSelectAlbumArtistTrackService } from '../../Core/Services/General/Busquedas/Get-Select-Album-Artist-Track/Get-Select-Album-Artist-Track.service';
import { Album, Track } from '../../Shared/Models/tracks';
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
  constructor(
    private unfollowService: UnfollowServiceService,
    private followService: FollowServiceService,
    private route: ActivatedRoute,
    private SelectQueryService: GetSelectAlbumArtistTrackService,
    private checkService: CheckUsersAnyService
  ) {}

  albumId: string = '';
  resultadoAlbum: Album | null = null;
  tracksTopFavoritos: boolean[] = [];
  loSigo: boolean = false;
  totalTiempo: number = 0;

  ngOnInit() {
    this.recogerId();
    this.viewSelectedAlbum();
    this.checkSiSigoalAlbum();
  }

  viewSelectedAlbum() {
    this.SelectQueryService.getAlbumInfoBackend(this.albumId).subscribe({
      next: (res: Album) => {
        this.resultadoAlbum = res;

        const tracks = this.resultadoAlbum?.tracks?.items || [];

        // Obtener IDs de canciones
        const trackIds = tracks.map((track: Track) => track.id).filter(Boolean);

        // Calcular duración total del álbum
        this.totalTiempo = tracks.reduce((sum: number, track: Track) => sum + (track.duration_ms || 0), 0);

        // Verificar cuáles están en favoritos
        this.checkService.checkFavoritas(trackIds.slice(0, 50)).subscribe({
          next: (res: boolean[]) => {
            this.tracksTopFavoritos = res;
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
    this.SelectQueryService.checkIfUserFollowsAlbum(this.albumId).subscribe({
      next: (res: boolean) => {
        this.loSigo = res;
      },
      error: () => {
        console.error('Error al comprobar si sigues el álbum');
      }
    });
  }

  recogerId() {
    this.route.paramMap.subscribe(parametro => {
      this.albumId = parametro.get('id') || '';
    });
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
