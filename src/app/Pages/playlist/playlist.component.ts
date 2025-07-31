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
import { FollowServiceService } from '../../Core/Services/General/AddPut/AddFollowArtistAlbumProfile/followService.service';
@Component({
  selector: 'app-playlist',
  standalone: true,
  imports: [CommonModule, RouterLink, MatIconModule, TrackCardPlaylistComponent],
  templateUrl: './playlist.component.html',
  styleUrl: './playlist.component.scss'
})
export class PlaylistComponent {
  constructor(private followService: FollowServiceService, private unfollowService: UnfollowServiceService, private route: ActivatedRoute, private SelectQueryService: GetSelectAlbumArtistTrackService, private checkfollowService: CheckUsersAnyService) { }

  playlistId: string = ' ';
  resultPlaylist: Playlist | null = null;
  resultPlaylistTracks: PlaylistTrackItem[] = [];
  followed: boolean = false;
  favoriteTracks: boolean[] = [];
  ngOnInit() {
    this.getId();
    this.viewSelectedPlaylist();
    this.checkIfIfollowPlaylist();
  }

  getId() {
    this.route.paramMap.subscribe(parametro => {
      this.playlistId = parametro.get('id') || '';
    })
  }
  viewSelectedPlaylist() {
    this.SelectQueryService.getPlaylistInfo(this.playlistId).subscribe({
      next: (res: Playlist) => {
        this.resultPlaylist = res;
        this.resultPlaylistTracks = res.tracks.items;

        // Obtener IDs de canciones
        const trackIds = this.resultPlaylistTracks.map(item => item.track.id).filter(Boolean);

        // Verificar cuáles están en favoritos
        this.checkfollowService.checkFavoritas(trackIds.slice(0, 50)).subscribe({
          next: (res: boolean[]) => {
            this.favoriteTracks = res;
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
  checkIfIfollowPlaylist() {
    this.SelectQueryService.checkIfIfollowPlaylist(this.playlistId).subscribe({
      next: (res: boolean) => {
        this.followed = res; // true si sigue la playlist
      },
      error: (err) => {
        console.error('Error verificando si sigue la playlist:', err);
      }
    });
  }

  followUnfollow() {
    const ids = [this.playlistId];

    if (this.followed) {
      // Unfollow
      this.unfollowService.unfollow('playlists', ids).subscribe({
        next: () => {
          this.followed = false;
        },
        error: (err) => {
          console.error('Error al dejar de seguir el artista', err);
        }
      });
    } else {
      // Follow
      this.followService.follow('playlists', ids).subscribe({
        next: () => {
          this.followed = true;
        },
        error: (err) => {
          console.error('Error al seguir el artista', err);
        }
      });
    }
  }
}
