import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';


//Import Componentes
import { PlaylistCardProfileComponent } from '../../Shared/Components/playlist-card-profile/playlist-card-profile.component';
//Import Servicios
import { CheckUsersAnyService } from '../../Core/Services/General/Busquedas/Check-User\'s-Any/Check-User\'s-Any.service';
import { GetUserFollowedPlaylistService } from '../../Core/Services/General/Busquedas/Get-User-Followed-Playlist/Get-User-Followed-Playlist.service';
import { GetSelectAlbumArtistTrackService } from '../../Core/Services/General/Busquedas/Get-Select-Album-Artist-Track/Get-Select-Album-Artist-Track.service';

//Import Material
import { MatTabsModule } from '@angular/material/tabs';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

//Import interfaces
import { MyPlaylistsResponse, Playlist } from '../../Shared/Models/myplaylist-response';
import { Usuario } from '../../Shared/Models/usuario';
import { FollowServiceService } from '../../Core/Services/General/AddPut/AddFollowArtistAlbumProfile/followService.service';
import { UnfollowServiceService } from '../../Core/Services/General/Delete/UnfollowService/UnfollowService.service';
@Component({
  selector: 'app-user',
  standalone: true,
  imports: [MatTabsModule, MatCardModule, CommonModule, MatIconModule, PlaylistCardProfileComponent],
  templateUrl: './user.component.html',
  styleUrl: './user.component.scss'
})
export class UserComponent {
  constructor(private followService: FollowServiceService, private unfollowService: UnfollowServiceService, private route: ActivatedRoute, private checkService: CheckUsersAnyService, private SelectQueryService: GetSelectAlbumArtistTrackService, private ViewUserPlaylistService: GetUserFollowedPlaylistService) { }


  resultUser: Usuario | null = null;
  userId: string = ''

  type : string = ''

  totalPlaylists: number = 10; // ➜ debes obtenerlo desde Spotify
  followed: boolean = true;     // Debo conseguirlo con los check

  resultPlaylist: Playlist[] = [];

  ngOnInit() {
    this.getId();
    this.viewSelectedUser();
    this.checkIfIfollowUser();
    this.viewUserPlaylists()
  }
  getId() {
    this.route.paramMap.subscribe(parametro => {
      this.userId = parametro.get('id') || '';
    })
  }
  viewSelectedUser() {
    this.SelectQueryService.selectQuery<Usuario>('users', this.userId)?.subscribe({
      next: (res: Usuario) => {
        this.resultUser = res;
        this.type=res.type;
      },
      error: (err) => {
        console.error('Error al obtener el álbum:', err);
      }
    });
  }
  checkIfIfollowUser() {
    this.checkService.checkIfFollowing('artist', [this.userId]).subscribe({
      next: (res: boolean[]) => {
        this.followed = res[0];
      },
      error: (err: any) => {
        console.error('Error verificando si sigue al artista:', err);
      }
    });
  }
  viewUserPlaylists() {
    this.ViewUserPlaylistService.GetUserFollowedPlaylist(this.userId).subscribe({
      next: (res: MyPlaylistsResponse) => {
        this.resultPlaylist = res.items;

      }
    })
  }
  followUnfollow() {
    const ids = [this.userId];

    if (this.followed) {
      // Unfollow
      this.unfollowService.unfollow('user', ids).subscribe({
        next: () => {
          this.followed = false;
        },
        error: (err) => {
          console.error('Error al dejar de seguir el artista', err);
        }
      });
    } else {
      // Follow
      this.followService.follow('user', ids).subscribe({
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
