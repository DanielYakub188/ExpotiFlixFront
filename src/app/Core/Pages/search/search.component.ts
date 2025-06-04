import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';


//Imports Material
import { MatCardModule } from '@angular/material/card';
import { MatFormField, MatFormFieldModule } from '@angular/material/form-field';
import { MatInput, MatInputModule } from '@angular/material/input';
import { MatSelectionList } from '@angular/material/list';
import { MatSelectModule } from '@angular/material/select'
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

//Imports Web
import { HttpClientModule } from '@angular/common/http';
import { SpotifyService } from '../../Services/Spotify/spotify.service';

//Imports Componentes
import { AlbumCardComponent } from '../../../Shared/Components/album-card/album-card.component';
import { TrackCardComponent } from '../../../Shared/Components/track-card/track-card.component';
import { ArtistCardComponent } from '../../../Shared/Components/artist-card/artist-card.component';
import { MyPlaylistsResponse, Playlist } from '../../../Shared/Models/myplaylist-response';
import { PlaylistCardProfileComponent } from '../../../Shared/Components/playlist-card-profile/playlist-card-profile.component';
import { Album, Artist, Track } from '../../../Shared/Models/tracks';
import { SpotifyArtistResponse0, SpotifyArtistsResponse } from '../../../Shared/Models/artists';
@Component({
  selector: 'app-search',
  standalone: true,
  imports: [MatCardModule, TrackCardComponent, PlaylistCardProfileComponent, AlbumCardComponent, MatProgressSpinnerModule, HttpClientModule, FormsModule, CommonModule, MatIconModule, MatFormField, MatFormFieldModule, MatInputModule, MatInput, MatSelectionList, MatSelectModule, CommonModule, ArtistCardComponent, PlaylistCardProfileComponent],
  templateUrl: './search.component.html',
  styleUrl: './search.component.scss'
})
export class SearchComponent {
  constructor(private spotifyService: SpotifyService) { }



  //Variables
  Opciones =
    [
      'Tracks',
      'Albums',
      'Artists',
      'Playlists'
    ]
  searchText = '';            //Texto de busqueda
  OpcionElegida = this.Opciones[0];           //Opcion escogida
  isLoading: boolean = false;  //Posibilidad de que esté cargando resultados
  results: any[] = [];        //Almacen de resultados


  resultadosTracks : Track[] = [];
  resultadoAlbums : Album [] = [];
  resultadosArtists : Artist[] = [];
  resultadosPlaylist: Playlist[] = [];
  
  //Variables
  borrarTexto() {
    this.searchText = '';
  }
  onOpcionChange() {
    this.results = [];         // Vacía resultados
    this.isLoading = false;    // Asegura que el spinner no quede visible
  }
  buscar() {

    this.isLoading = true;  //Esta cargando

    //BUSQUEDA DE TRACKS CANCIONES

    if (this.searchText == '') {

    }
    else {
      if (this.OpcionElegida == 'Tracks') {
        this.vaciarResultados();
        const opcion = 'track';
        this.spotifyService.getQuery(this.searchText, opcion, 8).subscribe(
          {
            next: (res: any) => {
              this.results = res.tracks.items;
              this.isLoading = false;
            },
            error: (err) => {
              console.log('error al solicitar', err)
            }
          });
      }
      //BUSQUEDA DE TRACKS CANCIONES

      //BUSQUEDA DE ALBUMS
      if (this.OpcionElegida == 'Albums') {
        this.vaciarResultados();
        const opcion = 'album'
        //Recojo el Observable JSON
        this.spotifyService.getQuery(this.searchText, opcion, 10).subscribe({
          next: (res: any) => {
            this.results = res.albums.items.slice(0, 10);
            this.isLoading = false; // 👈 Finaliza la carga
          },
          error: (err) => {
            console.log('error al solicitar', err)
          }
        });
      }
      //BUSQUEDA DE ALBUMS

      //Busqueda de artistas
      if (this.OpcionElegida == 'Artists') {
        this.vaciarResultados();
        const opcion = 'artist';

        this.spotifyService.getQuery(this.searchText, opcion, 10)
          .subscribe({
            next: (res: any) => {
              this.results = res.artists.items;
              this.isLoading = false;
              console.log(res)
              console.log(res.items)
            },
            error: (err) => {
              console.log('error al solicitar', err)
            }
          })

      }
      if (this.OpcionElegida == 'Playlists') {
        this.results = [];
        this.resultadosPlaylist = [];
        const opcion = 'playlist'

        this.spotifyService.getQuery(this.searchText, opcion, 10).subscribe({
          next: (res: { playlists: MyPlaylistsResponse }) => {
            this.resultadosPlaylist = res.playlists.items;
            this.isLoading = false;
          },
          error: (err) => {
            console.log('error al solicitar', err);
          }
        })

      }
    }
  }
  vaciarResultados()
  {
    
    this.resultadosTracks = [];
    this.resultadoAlbums = [];
    this.resultadosArtists = [];
    this.resultadosPlaylist = [];
  }
}
