import { Component,AfterViewInit} from '@angular/core';
import { MatCard, MatCardContent, MatCardHeader, MatCardTitle } from '@angular/material/card';
import { CommonModule } from '@angular/common';
import { SpotifyService } from '../../Services/Spotify/spotify.service';
import { TrackCardComponent } from '../../../Shared/Components/track-card/track-card.component';
import { AlbumCardComponent } from '../../../Shared/Components/album-card/album-card.component';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { AlbumComponent } from '../album/album.component';
import { ArtistComponent } from '../artist/artist.component';
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [MatCard, MatCardHeader,MatCardContent, MatCardTitle, CommonModule, TrackCardComponent, AlbumCardComponent,MatProgressSpinnerModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

  //Objetos principales, el usuario autentificado y el auth object
  authObject: string | null = null
  userAuthenticated: boolean = false;



  tipoalbum = "Nuevos Lanzamientos :";
  tipoTrack = "Las mas escuchadas : ";

  constructor(private spotifyService: SpotifyService) { }
  resultsTopTracks: [] = [];
  resultsNewAlbums: [] = [];
  
  isLoading:boolean = false;
  
  //Componente de inicio
  ngAfterViewInit(): void {
    
    this.isLoading=true;
    const authObjectJson = localStorage.getItem('auth_object');
    if (authObjectJson) {
      this.authObject = JSON.parse(authObjectJson)
      this.userAuthenticated = true
    }

    this.spotifyService.getNewReleases().subscribe({
      next: (res: any) => {
        this.resultsNewAlbums = res.albums.items 

        this.isLoading=false;
      },
      error: (err) => {
        console.log('error al solicitar new releases', err)
        this.isLoading=false;
      }
    })
    this.spotifyService.getTop50GlobalTracks().subscribe({
      next: (res: any) => {
        this.resultsTopTracks = res.items.map((item: any) => item.track); // Extrae solo las canciones
        
        this.isLoading=false;
      },
      error: (err) => {
        console.error('Error al solicitar top tracks', err);

        this.isLoading=false;
      }
    });
  }



}
