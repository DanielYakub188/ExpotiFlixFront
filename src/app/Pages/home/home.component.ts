import { Component, AfterViewInit } from '@angular/core';
import { MatCard, MatCardContent, MatCardHeader, MatCardTitle } from '@angular/material/card';
import { CommonModule } from '@angular/common';
import { SpotifyService } from '../../Core/Services/Spotify/spotify.service';
import { TrackCardComponent } from '../../Shared/Components/track-card/track-card.component';
import { AlbumCardComponent } from '../../Shared/Components/album-card/album-card.component';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { AlbumComponent } from '../album/album.component';
import { ArtistComponent } from '../artist/artist.component';
import { Playlist, PlaylistTrackItem } from '../../Shared/Models/myplaylist-response';
import { CheckUsersAnyService } from '../../Core/Services/General/Busquedas/Check-User\'s-Any/Check-User\'s-Any.service';
import { GetSelectAlbumArtistTrackService } from '../../Core/Services/General/Busquedas/Get-Select-Album-Artist-Track/Get-Select-Album-Artist-Track.service';
import { TrackCardPlaylistComponent } from "../../Shared/Components/track-card-playlist/track-card-playlist.component";
import { TracksResponse } from '../../Shared/Models/track-response';
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [MatCard, MatCardHeader, MatCardContent, MatCardTitle, CommonModule, AlbumCardComponent, MatProgressSpinnerModule, TrackCardPlaylistComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements AfterViewInit {

  constructor(private spotifyService: SpotifyService, private selectQueryService: GetSelectAlbumArtistTrackService, private checkfollowService: CheckUsersAnyService) { }
  resultsTopTracks: [] = [];
  resultsNewAlbums: [] = [];
  
  //Objetos principales, el usuario autentificado y el auth object
  authObject: string | null = null
  userAuthenticated: boolean = false;

  playlistId: string = '';
  resultsPlaylist: any | null = null;
  resultsPlaylistTracks: PlaylistTrackItem[] = [];

  topTracks: boolean[] = [];

  isLoading: boolean = false;

  //Componente de inicio
  ngAfterViewInit(): void {

    this.isLoading = true;

    this.spotifyService.getNewReleases().subscribe({
      next: (res: any) => {
        this.resultsNewAlbums = res.items
        this.isLoading = false;
      },
      error: (err) => {
        console.error('error al solicitar new releases', err)
        this.isLoading = false;
      }
    })
    this.viewSelectedPlaylist()
  }

  viewSelectedPlaylist() {
    this.spotifyService.getTop50GlobalTracks().subscribe({
      next: (res: Playlist) => {
        this.resultsPlaylist = res;
        this.resultsPlaylistTracks = res.tracks.items;

        // Obtener IDs de canciones
        const trackIds = this.resultsPlaylistTracks.map(item => item.track.id).filter(Boolean);

        // Verificar cuáles están en favoritos
        this.checkfollowService.checkFavoritas(trackIds.slice(0, 50)).subscribe({
          next: (res: boolean[]) => {
            this.topTracks = res;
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
