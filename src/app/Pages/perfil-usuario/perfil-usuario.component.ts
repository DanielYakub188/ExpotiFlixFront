import { Component, AfterViewChecked, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SpotifyService } from '../../Core/Services/Spotify/spotify.service';
import { GetUserPlaylistsService } from '../../Core/Services/General/Busquedas/GetUserPlaylists/GetUserPlaylists.service';

//Import Material
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatTabsModule } from '@angular/material/tabs';
import { MatTabChangeEvent } from '@angular/material/tabs';
import { MatIconModule } from '@angular/material/icon';

//Import Interfaces
import { SpotifyArtistsResponse, Artist, Image } from '../../Shared/Models/artists';
import { Usuario } from '../../Shared/Models/usuario';
import { TracksResponse } from '../../Shared/Models/track-response';
import { MyPlaylistsResponse, Playlist } from '../../Shared/Models/myplaylist-response';

//Import Componente
import { ArtistCardComponent } from '../../Shared/Components/artist-card/artist-card.component';
import { Track } from '../../Shared/Models/tracks';
import { TrackCardProfileComponent } from '../../Shared/Components/track-card-profile/track-card-profile.component';
import { PlaylistCardProfileComponent } from '../../Shared/Components/playlist-card-profile/playlist-card-profile.component';

//Import Services
import { GetTopUserFavoritesService } from '../../Core/Services/General/Busquedas/GetTopUserFavorites/GetTopUserFavorites.service';
import { GetFollowedArtistsSongsService } from '../../Core/Services/General/Busquedas/Get-User-Followed-Artists-&-Songs/get-followed-artists-songs.service';

import { map, tap } from 'rxjs';
import { TrackCardComponent } from "../../Shared/Components/track-card/track-card.component";
import { CheckUsersAnyService } from '../../Core/Services/General/Busquedas/Check-User\'s-Any/Check-User\'s-Any.service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-perfil-usuario',
  standalone: true,
  imports: [MatCardModule, MatTabsModule, MatButtonModule,MatIconModule,ArtistCardComponent, TrackCardProfileComponent, PlaylistCardProfileComponent, TrackCardComponent],
  templateUrl: './perfil-usuario.component.html',
  styleUrl: './perfil-usuario.component.scss'
})
export class PerfilUsuarioComponent {
  constructor(private SpotifyService: SpotifyService, private checkfollowService: CheckUsersAnyService, private FollowedQueryService: GetFollowedArtistsSongsService, private PlaylistQueryService: GetUserPlaylistsService, private AuxiliarQueryService: GetTopUserFavoritesService, private router:Router) { }

  results: Usuario | null = null;
  resultsMasEscuchadosArtists: Artist[] = [];
  resultsArtistasSeguidos: Artist[] = []
  resultsTusTracksMasEscuchados: Track[] = [];
  resultsTusTracksFavoritos: any[] = [];
  resultsTusPlaylists: Playlist[] = [];

  tracksFavoritos: boolean[] = [];
  tracksTopFavoritos: boolean[] = [];

  profileImageUrl: string = '';

  ngOnInit() {
    this.getMyUserData();
    this.viewTusMasEscuchados();
  }

  logOut() {
    this.SpotifyService.logout();
    this.router.navigate(['/Login']);  // Redirigir a la página de Login
  }
  onTabChange(event: MatTabChangeEvent): void {
    console.log('Tab seleccionado:', event.index);

    switch (event.index) {
      case 0:
        this.viewTusMasEscuchados();
        break;
      case 1:
        this.viewFollowedArtists();
        break;
      case 2:
        this.viewOwnedPlaylists();
        break;
      case 3:
        this.viewFavoriteSongs();
    }
  }


  getMyUserData() {
    //Recoger mi Perfil
    this.SpotifyService.getQueryMe()
      .subscribe({
        next: (res: any) => {
          this.results = res;
          this.profileImageUrl = res.images?.[0]?.url //Direccion de la imagen
          // console.log(this.results)
        },
        error: (err) => {
          console.log('error al solicitar', err)
        }
      })
  }
  viewTusMasEscuchados() {
    this.AuxiliarQueryService.getTopUserFavoritesArtists()
      .subscribe({
        next: (res: SpotifyArtistsResponse) => {
          this.resultsMasEscuchadosArtists = res.items;
          // console.log('result mas escuchado : ', this.resultsMasEscuchadosArtists);
        },
        error: (err) => {
          console.log('error al solicitar', err);
        }
      });
    this.AuxiliarQueryService.getTopUserFavoriteTracks()
      .subscribe({
        next: (res: TracksResponse) => {
          this.resultsTusTracksMasEscuchados = res.items;
          // console.log('Tracks más escuchados:', this.resultsTusTracksMasEscuchados);
          // Obtener IDs de canciones del resultado
          const trackIds = this.resultsTusTracksMasEscuchados.map(item => item.id).filter(Boolean);

          // Verificar cuáles están en favoritos
          this.checkfollowService.checkFavoritas(trackIds.slice(0, 50)).subscribe({
            next: (res: boolean[]) => {
              this.tracksTopFavoritos = res;
              console.log('Favoritos:', res);
            },
            error: err => {
              console.error('Error al comprobar favoritos', err);
            }
          });
        },
        error: (err: any) => console.error(err)
      });
  }


  viewFollowedArtists() {
    this.FollowedQueryService.GetFollowedArtists().pipe(
      tap((res: SpotifyArtistsResponse) => {
        this.resultsArtistasSeguidos = res.items;
        console.log(res)
      })
    ).subscribe({
      error: (err: any) => {
        console.log('error al solicitar artistas seguidos', err);
      }
    });
  }

  viewOwnedPlaylists() {

    this.PlaylistQueryService.GetMyPersonalPlaylists()?.subscribe({
      next: (res: MyPlaylistsResponse) => {
        this.resultsTusPlaylists = res.items;
      },
      error: (err) => {
        console.log('error al recoger playlists personales', err)
      }
    })
    // lógica futura https://api.spotify.com/v1/me/playlists 
  }
  viewFavoriteSongs() {
    this.FollowedQueryService.GetFollowedSongs()?.subscribe({
      next: (res: TracksResponse) => {
        // Mapear correctamente los tracks desde los items
        this.resultsTusTracksFavoritos = res.items.map((item: { track: Track; }) => item.track);
        

        // Obtener IDs de canciones
        const trackIds = this.resultsTusTracksFavoritos.map(track => track.id).filter(Boolean);

        // Verificar cuáles están en favoritos
        this.checkfollowService.checkFavoritas(trackIds.slice(0, 50)).subscribe({
          next: (res: boolean[]) => {
            this.tracksFavoritos = res;
            console.log(res)
          },
          error: err => {
            console.error('Error al comprobar favoritos', err);
          }
        });
      },
      error: (err: any) => {
        console.log('Error al solicitar canciones favoritas', err);
      }
    });
  }
}
