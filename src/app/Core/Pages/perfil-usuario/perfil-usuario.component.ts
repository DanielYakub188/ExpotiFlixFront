import { Component, AfterViewChecked, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SpotifyService } from '../../Services/Spotify/spotify.service';
import { GetUserPlaylistsService } from '../../Services/General/Busquedas/GetUserPlaylists/GetUserPlaylists.service';

//Import Material
import { MatCardModule } from '@angular/material/card';
import { MatTabsModule } from '@angular/material/tabs';
import { MatTabChangeEvent } from '@angular/material/tabs';
import { MatIcon } from '@angular/material/icon';
//Import Interfaces
import { SpotifyArtistsResponse, Artist, Image } from './artists';
import { Usuario } from '../../../Shared/Models/usuario';
import { TracksResponse } from '../../../Shared/Models/track-response';
import { MyPlaylistsResponse, Playlist } from '../../../Shared/Models/myplaylist-response';

//Import Componente
import { ArtistCardComponent } from '../../../Shared/Components/artist-card/artist-card.component';
import { Track } from '../../../Shared/Models/tracks';
import { TrackCardProfileComponent } from '../../../Shared/Components/track-card-profile/track-card-profile.component';
import { PlaylistCardProfileComponent } from '../../../Shared/Components/playlist-card-profile/playlist-card-profile.component';

//Import Services
import { GetTopUserFavoritesService } from '../../Services/General/Busquedas/GetTopUserFavorites/GetTopUserFavorites.service';

@Component({
  selector: 'app-perfil-usuario',
  standalone: true,
  imports: [MatCardModule, MatTabsModule, ArtistCardComponent,TrackCardProfileComponent,PlaylistCardProfileComponent,MatIcon],
  templateUrl: './perfil-usuario.component.html',
  styleUrl: './perfil-usuario.component.scss'
})
export class PerfilUsuarioComponent {
  constructor(private SpotifyService: SpotifyService,private PlaylistQueryService: GetUserPlaylistsService, private AuxiliarQueryService: GetTopUserFavoritesService) { }

  results: Usuario | null = null;
  resultsMasEscuchadosArtists: Artist[] = [];
  resultsTusTracksMasEscuchados: Track[] = [];
  resultsTusPlaylists:Playlist[] = [];

  profileImageUrl: string = '';

  ngOnInit() {
    this.getMyUserData();
    this.viewTusMasEscuchados();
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
    }
  }


  getMyUserData()
  {
        //Recoger mi Perfil
    this.SpotifyService.getQueryMe()
      .subscribe({
        next: (res: any) => {
          this.results = res;
          this.profileImageUrl = res.images?.[0]?.url //Direccion de la imagen
          console.log(this.results)
        },
        error: (err) => {
          console.log('error al solicitar', err)
        }
      })
  }
  viewTusMasEscuchados() {
    console.log('Función: viewTusFavoritos()');

    this.AuxiliarQueryService.getTopUserFavoritesArtists()
      .subscribe({
        next: (res: SpotifyArtistsResponse) => {
          this.resultsMasEscuchadosArtists = res.items;
          console.log('result mas escuchado : ', this.resultsMasEscuchadosArtists);
        },
        error: (err) => {
          console.log('error al solicitar', err);
        }
      });
    this.AuxiliarQueryService.getTopUserFavoriteTracks()
      .subscribe({
        next: (res: TracksResponse) => {
          this.resultsTusTracksMasEscuchados = res.items;
          console.log('Tracks más escuchados:', this.resultsTusTracksMasEscuchados);
        },
        error: (err: any) => console.error(err)
      });
  }


  viewFollowedArtists() {
    console.log('Función: viewFollowedArtists()');
    // lógica futura
  }

  viewOwnedPlaylists() {
    console.log('Función: viewOwnedPlaylists()');

    this.PlaylistQueryService.GetMyPersonalPlaylists()?.subscribe({
      next:(res: MyPlaylistsResponse)=>{
        this.resultsTusPlaylists = res.items;
        console.log(res)
      },
      error:(err)=>{
        console.log('error al recoger playlists personales',err)
      }
    })

    // lógica futura https://api.spotify.com/v1/me/playlists 


  }
}
