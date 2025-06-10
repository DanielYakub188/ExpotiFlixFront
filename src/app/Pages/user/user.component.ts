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
import { FollowServiceService } from '../../Core/Services/General/AddPut/AddFollowArtistAlbumProfile/FollowService.service';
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


  resultadoUsuario: Usuario | null = null;
  userId: string = ''

  type : string = ''

  totalPlaylists: number = 10; // ➜ debes obtenerlo desde Spotify
  meSigue: boolean = true;     // Debo conseguirlo con los check

  ResultadoPlaylist: Playlist[] = [];

  ngOnInit() {
    this.recogerId();
    this.viewSelectedUser();
    this.checkSiSigoAlUsuario();
    this.viewUserPlaylists()
  }
  recogerId() {
    this.route.paramMap.subscribe(parametro => {
      this.userId = parametro.get('id') || '';
    })
  }
  viewSelectedUser() {
    this.SelectQueryService.SelectQuery<Usuario>('users', this.userId)?.subscribe({
      next: (res: Usuario) => {
        this.resultadoUsuario = res;
        this.type=res.type;
      },
      error: (err) => {
        console.error('Error al obtener el álbum:', err);
      }
    });
  }
  checkSiSigoAlUsuario() {
    this.checkService.SelectQuery<boolean[]>('me/following/contains', {
      type: 'user',
      ids: this.userId
    }).subscribe({
      next: (res: boolean[]) => {
        this.meSigue = res[0];
      },
      error: (err) => {
        console.error('Error verificando si sigue al usuario:', err);
      }
    });
  }
  viewUserPlaylists() {
    this.ViewUserPlaylistService.GetUserFollowedPlaylist(this.userId).subscribe({
      next: (res: MyPlaylistsResponse) => {
        this.ResultadoPlaylist = res.items;

      }
    })
  }
  followUnfollow() {
    const ids = [this.userId];

    if (this.meSigue) {
      // Unfollow
      this.unfollowService.unfollow('user', ids).subscribe({
        next: () => {
          this.meSigue = false;
        },
        error: (err) => {
          console.error('Error al dejar de seguir el artista', err);
        }
      });
    } else {
      // Follow
      this.followService.follow('user', ids).subscribe({
        next: () => {
          this.meSigue = true;
        },
        error: (err) => {
          console.error('Error al seguir el artista', err);
        }
      });
    }
  }

}
