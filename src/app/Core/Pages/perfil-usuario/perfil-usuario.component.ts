import { Component, AfterViewChecked, AfterViewInit } from '@angular/core';
import { MatCardModule } from '@angular/material/card';

import { MatTabsModule } from '@angular/material/tabs';
import { SpotifyService } from '../../Services/Spotify/spotify.service';
import { Usuario } from './usuario';
import { MatTabChangeEvent } from '@angular/material/tabs';

import { CommonModule } from '@angular/common';
import { GetTopUserFavoritesService } from '../../Services/General/Busquedas/GetTopUserFavorites.service';
@Component({
  selector: 'app-perfil-usuario',
  standalone: true,
  imports: [MatCardModule, MatTabsModule],
  templateUrl: './perfil-usuario.component.html',
  styleUrl: './perfil-usuario.component.scss'
})
export class PerfilUsuarioComponent {
  constructor(private SpotifyService: SpotifyService, private AuxiliarQueryService: GetTopUserFavoritesService) { }

  results: Usuario | null = null;
  resultsMasEscuchados: any = [];

  profileImageUrl: string = '';

  ngOnInit() {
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



  viewTusMasEscuchados() {
    console.log('Función: viewTusFavoritos()');
    // lógica futura

    this.AuxiliarQueryService.getTopUserFavoritesArtists()
      .subscribe({
        next: (res: any) => {
          this.resultsMasEscuchados = res;
          console.log('result mas escuchado : ', this.resultsMasEscuchados)

        },
        error: (err) => {
          console.log('error al solicitar', err)
        }
      })
  }

  viewFollowedArtists() {
    console.log('Función: viewFollowedArtists()');
    // lógica futura
  }

  viewOwnedPlaylists() {
    console.log('Función: viewOwnedPlaylists()');
    // lógica futura
  }
}
