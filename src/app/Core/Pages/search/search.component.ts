import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';


//Imports Material
import { MatCardModule } from '@angular/material/card';
import { MatFormField,MatFormFieldModule } from '@angular/material/form-field';
import { MatInput, MatInputModule } from '@angular/material/input';
import { MatSelectionList } from '@angular/material/list';
import {MatSelectModule} from '@angular/material/select'
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

//Imports Web
import { HttpClientModule } from '@angular/common/http';
import { SpotifyService } from '../../Services/Spotify/spotify.service';

//Imports Componentes
import { AlbumCardComponent } from '../../../Shared/Components/album-card/album-card.component';
import { TrackCardComponent } from '../../../Shared/Components/track-card/track-card.component';
import { ArtistCardComponent } from '../../../Shared/Components/artist-card/artist-card.component';
@Component({
  selector: 'app-search',
  standalone: true,
  imports: [MatCardModule, TrackCardComponent, AlbumCardComponent, MatProgressSpinnerModule, HttpClientModule, FormsModule, CommonModule, MatIconModule, MatFormField, MatFormFieldModule, MatInputModule, MatInput, MatSelectionList, MatSelectModule, CommonModule, ArtistCardComponent],
  templateUrl: './search.component.html',
  styleUrl: './search.component.scss'
})
export class SearchComponent {
  constructor(private spotifyService: SpotifyService){}

  //Variables
  Opciones = 
  [
    'Tracks',
    'Albums',
    'Artists',
    'Playlists'
  ] 
  searchText = '';            //Texto de busqueda
  OpcionElegida='';           //Opcion escogida
  isLoading:boolean = false;  //Posibilidad de que esté cargando resultados
  results: any[] = [];        //Almacen de resultados
  //Variables


  borrarTexto()
  {
    this.searchText= '';
  }
    onOpcionChange() {
    this.results = [];         // Vacía resultados
    this.isLoading = false;    // Asegura que el spinner no quede visible
  }
  buscar()
  {
    console.log(`Busqueda de: ${this.searchText}`);
    console.log(`Tipo : ${this.OpcionElegida}`)

    this.isLoading = true;  //Esta cargando

//BUSQUEDA DE TRACKS CANCIONES

  if(this.searchText == ''){
    alert('rellena el texto');
  }
  else{
    if(this.OpcionElegida == 'Tracks')  
      {
        this.results= []; //Reinicio la busqueda

        console.log('Consulta de pistas');
        const opcion ='track';
        this.spotifyService.getQuery(this.searchText,opcion,8).subscribe(
          {
            next:(res:any) =>{
              this.results = res.tracks.items;
              console.log(`Canciones encontradas : ${this.results}`);
              this.isLoading = false; 
            },
            error: (err)=>
              {
                console.log('error al solicitar',err)
              }
          });
      }
//BUSQUEDA DE TRACKS CANCIONES

//BUSQUEDA DE ALBUMS
    if(this.OpcionElegida == 'Albums')
      {
        this.results= []; //Reinicio la busqueda
        const opcion = 'album'
        console.log('Consulta de Albums');
        //Recojo el Observable JSON
        this.spotifyService.getQuery(this.searchText,opcion,10).subscribe({
          next: (res:any) => {
            this.results = res.albums.items.slice(0,10);
            console.log('Albumes encontrados : ', this.results)
            this.isLoading = false; // 👈 Finaliza la carga
          },
          error: (err)=>{
            console.log('error al solicitar',err)
          }
        });
      }
//BUSQUEDA DE ALBUMS

//Busqueda de artistas
    if(this.OpcionElegida == 'Artists')
      {
        this.results= []; //Reinicio la busqueda
        const opcion = 'artist'
        console.log('Consulta de Artistas');
        
        this.spotifyService.getQuery(this.searchText,opcion,10)
        .subscribe({
          next: (res:any) =>
            {
              this.results = res.artists.items;
              console.log('Artistas encontrados : ', this.results)
              this.isLoading = false;
            },
            error: (err)=>{
              console.log('error al solicitar',err)
            }
        })

      }
//Busqueda de artistas
    if(this.OpcionElegida == 'Playlists')
      {
        this.results= []; //Reinicio la busqueda
        console.log('Consulta de Playlist');
      }
  }
}
}
