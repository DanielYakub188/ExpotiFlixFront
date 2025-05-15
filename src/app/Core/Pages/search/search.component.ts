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
@Component({
  selector: 'app-search',
  standalone: true,
  imports: [MatCardModule,AlbumCardComponent,MatProgressSpinnerModule,HttpClientModule,FormsModule,CommonModule,MatIconModule, MatFormField, MatFormFieldModule,MatInputModule,MatInput,MatSelectionList,MatSelectModule,CommonModule],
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
  buscar()
  {
    console.log(`Busqueda de: ${this.searchText}`);
    console.log(`Tipo : ${this.OpcionElegida}`)

    this.isLoading = true;  //Esta cargando

    if(this.OpcionElegida == 'Tracks')
      {
        console.log('Consulta de pistas');
      }

    if(this.OpcionElegida == 'Albums')
      {
        
        console.log('Consulta de Albums');
        //Recojo el Observable JSON
        this.spotifyService.buscarAlbums(this.searchText).subscribe({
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

    if(this.OpcionElegida == 'Artists')
      {
        console.log('Consulta de Artistas');
      }

    if(this.OpcionElegida == 'Playlists')
      {
        console.log('Consulta de Playlist');
      }
  }
}
