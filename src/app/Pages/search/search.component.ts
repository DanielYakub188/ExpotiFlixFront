import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, filter } from 'rxjs/operators';

// Imports Material
import { MatCardModule } from '@angular/material/card';
import { MatFormField, MatFormFieldModule } from '@angular/material/form-field';
import { MatInput, MatInputModule } from '@angular/material/input';
import { MatSelectionList } from '@angular/material/list';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

// Imports Web
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { SpotifyService } from '../../Core/Services/Spotify/spotify.service';

// Imports Componentes
import { AlbumCardComponent } from '../../Shared/Components/album-card/album-card.component';
import { TrackCardComponent } from '../../Shared/Components/track-card/track-card.component';
import { ArtistCardComponent } from '../../Shared/Components/artist-card/artist-card.component';
import { MyPlaylistsResponse, Playlist } from '../../Shared/Models/myplaylist-response';
import { PlaylistCardProfileComponent } from '../../Shared/Components/playlist-card-profile/playlist-card-profile.component';
import { Album, Artist, Track } from '../../Shared/Models/tracks';
import { SpotifyArtistResponse0, SpotifyArtistsResponse } from '../../Shared/Models/artists';
import { CheckUsersAnyService } from '../../Core/Services/General/Busquedas/Check-User\'s-Any/Check-User\'s-Any.service';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [
    MatCardModule,
    TrackCardComponent,
    PlaylistCardProfileComponent,
    AlbumCardComponent,
    MatProgressSpinnerModule,
    HttpClientModule,
    FormsModule,
    CommonModule,
    MatIconModule,
    MatFormField,
    MatFormFieldModule,
    MatInputModule,
    MatInput,
    MatSelectionList,
    MatSelectModule,
    ArtistCardComponent,
    PlaylistCardProfileComponent
  ],
  templateUrl: './search.component.html',
  styleUrl: './search.component.scss'
})
export class SearchComponent implements OnInit {
  constructor(
    private spotifyService: SpotifyService,
    private checkfollowService: CheckUsersAnyService,
    private http: HttpClient
  ) { }


  private searchSubject = new Subject<string>();
  ngOnInit(): void {
    this.searchSubject.pipe(
      debounceTime(400),               // Espera 400ms después de la última tecla
      distinctUntilChanged(),          // Solo si cambia el texto
      filter(text => text.length >= 3) // Solo si tiene al menos 2 letras
    ).subscribe(text => {
      this.buscar(); // Llama a tu función de búsqueda
    });
  }






  tracksFavoritos: boolean[] = [];


  // Variables
  Opciones = ['Tracks', 'Albums', 'Artists', 'Playlists'];
  searchText = '';
  OpcionElegida = this.Opciones[0];
  isLoading: boolean = false;
  results: any[] = [];

  resultadosTracks: Track[] = [];
  resultadoAlbums: Album[] = [];
  resultadosArtists: Artist[] = [];
  resultadosPlaylist: Playlist[] = [];

  borrarTexto() {
    this.searchText = '';
  }

  onOpcionChange() {
    this.results = [];
    this.isLoading = false;
  }

  buscar() {
    this.isLoading = true;
    this.http.post('http://localhost:8080/api/busquedas', null, {
      params: {
        query: this.searchText,
        tipo: this.OpcionElegida
      }
    }).subscribe({
      next: () => console.log('Búsqueda registrada'),
      error: err => console.error('Error al registrar búsqueda', err)
    });
    if (this.searchText === '') {
      this.isLoading = false;
      return;
    }

    if (this.OpcionElegida === 'Tracks') {
      this.vaciarResultados();
      const opcion = 'track';
      this.spotifyService.getQuery(this.searchText, opcion, 8).subscribe({
        next: (res: any) => {
          this.results = res.tracks.items;
          this.isLoading = false;

          // Obtener IDs de canciones del resultado
          const trackIds = this.results.map(item => item.id).filter(Boolean);

          // Verificar cuáles están en favoritos
          this.checkfollowService.checkFavoritas(trackIds.slice(0, 50)).subscribe({
            next: (res: boolean[]) => {
              this.tracksFavoritos = res;
              console.log('Favoritos:', res);
            },
            error: (err) => {
              console.error('Error al comprobar favoritos', err);
            }
          });
        },
        error: (err) => {
          console.log('error al solicitar', err);
        }
      });
    }

    if (this.OpcionElegida === 'Albums') {
      this.vaciarResultados();
      const opcion = 'album';
      this.spotifyService.getQuery(this.searchText, opcion, 10).subscribe({
        next: (res: any) => {
          this.results = res.albums.items.slice(0, 10);
          this.isLoading = false;
        },
        error: (err) => {
          console.log('error al solicitar', err);
        }
      });
    }

    if (this.OpcionElegida === 'Artists') {
      this.vaciarResultados();
      const opcion = 'artist';
      this.spotifyService.getQuery(this.searchText, opcion, 10).subscribe({
        next: (res: any) => {
          this.results = res.artists.items;
          this.isLoading = false;
          console.log(res);
        },
        error: (err) => {
          console.log('error al solicitar', err);
        }
      });
    }

    if (this.OpcionElegida === 'Playlists') {
      this.results = [];
      this.resultadosPlaylist = [];
      const opcion = 'playlist';
      this.spotifyService.getQuery(this.searchText, opcion, 10).subscribe({
        next: (res: { playlists: MyPlaylistsResponse }) => {
          this.resultadosPlaylist = res.playlists.items;
          this.isLoading = false;
        },
        error: (err) => {
          console.log('error al solicitar', err);
        }
      });
    }
  }

  vaciarResultados() {
    this.resultadosTracks = [];
    this.resultadoAlbums = [];
    this.resultadosArtists = [];
    this.resultadosPlaylist = [];
  }

  onSearchTextChanged(text: string): void {
    this.searchSubject.next(text);
  }
}
