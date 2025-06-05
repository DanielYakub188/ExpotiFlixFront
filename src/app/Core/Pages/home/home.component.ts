import { Component, AfterViewInit } from '@angular/core';
import { MatCard, MatCardContent, MatCardHeader, MatCardTitle } from '@angular/material/card';
import { CommonModule } from '@angular/common';
import { SpotifyService } from '../../Services/Spotify/spotify.service';
import { TrackCardComponent } from '../../../Shared/Components/track-card/track-card.component';
import { AlbumCardComponent } from '../../../Shared/Components/album-card/album-card.component';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { AlbumComponent } from '../album/album.component';
import { ArtistComponent } from '../artist/artist.component';
import { Playlist, PlaylistTrackItem } from '../../../Shared/Models/myplaylist-response';
import { CheckUsersAnyService } from '../../Services/General/Busquedas/Check-User\'s-Any/Check-User\'s-Any.service';
import { GetSelectAlbumArtistTrackService } from '../../Services/General/Busquedas/Get-Select-Album-Artist-Track/Get-Select-Album-Artist-Track.service';
import { TrackCardPlaylistComponent } from "../../../Shared/Components/track-card-playlist/track-card-playlist.component";
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [MatCard, MatCardHeader, MatCardContent, MatCardTitle, CommonModule, TrackCardComponent, AlbumCardComponent, MatProgressSpinnerModule, TrackCardPlaylistComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements AfterViewInit {

  //Objetos principales, el usuario autentificado y el auth object
  authObject: string | null = null
  userAuthenticated: boolean = false;

  playlistId: string = '';
  resultadoPlaylist: any | null = null;
  resultadoPlaylistTracks: PlaylistTrackItem[] = [];


  tipoalbum = "Nuevos Lanzamientos :";
  tipoTrack = "Las mas escuchadas : ";
  tracksTopFavoritos: boolean[] = [];

  constructor(private spotifyService: SpotifyService, private SelectQueryService: GetSelectAlbumArtistTrackService, private checkfollowService: CheckUsersAnyService) { }
  resultsTopTracks: [] = [];
  resultsNewAlbums: [] = [];

  isLoading: boolean = false;

  //Componente de inicio
  ngAfterViewInit(): void {

    this.isLoading = true;

    this.spotifyService.getNewReleases().subscribe({
      next: (res: any) => {
        this.resultsNewAlbums = res.albums.items

        this.isLoading = false;
      },
      error: (err) => {
        console.log('error al solicitar new releases', err)
        this.isLoading = false;
      }
    })
    this.viewSelectedPlaylist()
  }

  viewSelectedPlaylist() {
    this.SelectQueryService.SelectQuery<Playlist>('playlists', '3cEYpjA9oz9GiPac4AsH4n')?.subscribe({
      next: (res: Playlist) => {
        this.resultadoPlaylist = res;
        this.resultadoPlaylistTracks = res.tracks.items;

        // Obtener IDs de canciones
        const trackIds = this.resultadoPlaylistTracks.map(item => item.track.id).filter(Boolean);

        // Verificar cuáles están en favoritos
        this.checkfollowService.checkFavoritas(trackIds.slice(0, 50)).subscribe({
          next: (res: boolean[]) => {
            this.tracksTopFavoritos = res;
            console.log(res)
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


}
