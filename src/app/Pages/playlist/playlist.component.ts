import { Component } from '@angular/core';
import { Playlist, PlaylistTrackItem } from '../../Shared/Models/myplaylist-response';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { GetSelectAlbumArtistTrackService } from '../../Core/Services/General/Busquedas/Get-Select-Album-Artist-Track/Get-Select-Album-Artist-Track.service';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { CheckUsersAnyService } from '../../Core/Services/General/Busquedas/Check-User\'s-Any/Check-User\'s-Any.service';
import { TrackCardPlaylistComponent } from '../../Shared/Components/track-card-playlist/track-card-playlist.component';
import { Track } from '../../Shared/Models/tracks';
import { UnfollowServiceService } from '../../Core/Services/General/Delete/UnfollowService/UnfollowService.service';
import { FollowServiceService } from '../../Core/Services/General/AddPut/AddFollowArtistAlbumProfile/FollowService.service';
@Component({
  selector: 'app-playlist',
  standalone: true,
  imports: [CommonModule, RouterLink, MatIconModule, TrackCardPlaylistComponent],
  templateUrl: './playlist.component.html',
  styleUrl: './playlist.component.scss'
})
export class PlaylistComponent {
  constructor(private followService: FollowServiceService, private unfollowService: UnfollowServiceService,private route: ActivatedRoute, private SelectQueryService: GetSelectAlbumArtistTrackService, private checkfollowService: CheckUsersAnyService) { }

  playlistId: string = ' ';
  resultadoPlaylist: Playlist | null = null;
  resultadoPlaylistTracks: PlaylistTrackItem[] = [];
  meSigue: boolean = false;
  tracksFavoritos: boolean[] = [];
  ngOnInit() {
    this.recogerId();
    this.viewSelectedPlaylist();
    this.checkSiSigoLaPlaylist();
  }

  recogerId() {
    this.route.paramMap.subscribe(parametro => {
      this.playlistId = parametro.get('id') || '';
    })
  }
  viewSelectedPlaylist() {
    this.SelectQueryService.SelectQuery<Playlist>('playlists', this.playlistId)?.subscribe({
      next: (res: Playlist) => {
        this.resultadoPlaylist = res;
        this.resultadoPlaylistTracks = res.tracks.items;

        // Obtener IDs de canciones
        const trackIds = this.resultadoPlaylistTracks.map(item => item.track.id).filter(Boolean);

        // Verificar cuáles están en favoritos
        this.checkfollowService.checkFavoritas(trackIds.slice(0, 50)).subscribe({
          next: (res: boolean[]) => {
            this.tracksFavoritos = res;
          },
          error: err => {
            console.error('Error al comprobar favoritos', err);
          }
        });
      },
      error: (err) => {
        console.error('Error al obtener la playlist:', err);
      }
    });
  }
  checkSiSigoLaPlaylist() {
    this.checkfollowService.SelectQuery<boolean[]>(
      `playlists/${this.playlistId}/followers/contains`,
    ).subscribe({
      next: (res: boolean[]) => {
        this.meSigue = res[0]; // true si sigue la playlist
      },
      error: (err) => {
        console.error('Error verificando si sigue la playlist:', err);
      }
    });
  }
   followUnfollow() {
    const ids = [this.playlistId];

    if (this.meSigue) {
      // Unfollow
      this.unfollowService.unfollow('playlists', ids).subscribe({
        next: () => {
          this.meSigue = false;
          console.log('Unfollowed');
        },
        error: (err) => {
          console.error('Error al dejar de seguir el artista', err);
        }
      });
    } else {
      // Follow
      this.followService.follow('playlists', ids).subscribe({
        next: () => {
          this.meSigue = true;
          console.log('followed')
        },
        error: (err) => {
          console.error('Error al seguir el artista', err);
        }
      });
    }
  }
}
