import { Component } from '@angular/core';
import { MatTabsModule } from '@angular/material/tabs';
import { MatCardModule } from '@angular/material/card';
import { Usuario } from '../../../Shared/Models/usuario';
import { GetSelectAlbumArtistTrackService } from '../../Services/General/Busquedas/Get-Select-Album-Artist-Track/Get-Select-Album-Artist-Track.service';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { CheckUsersAnyService } from '../../Services/General/Busquedas/Check-User\'s-Any/Check-User\'s-Any.service';
@Component({
  selector: 'app-user',
  standalone: true,
  imports: [MatTabsModule, MatCardModule, CommonModule, MatIconModule],
  templateUrl: './user.component.html',
  styleUrl: './user.component.scss'
})
export class UserComponent {
  constructor(private route: ActivatedRoute, private checkService: CheckUsersAnyService, private SelectQueryService: GetSelectAlbumArtistTrackService) { }
  resultadoUsuario: Usuario | null = null;
  userId: string = ''

  totalPlaylists: number = 10; // ➜ debes obtenerlo desde Spotify
  meSigue: boolean = true;     // Debo conseguirlo con los check
  ngOnInit() {
    this.recogerId();
    this.viewSelectedArtist();
    this.checkSiSigoAlUsuario();
  }
  recogerId() {
    this.route.paramMap.subscribe(parametro => {
      this.userId = parametro.get('id') || '';
    })
  }
  viewSelectedArtist() {
    this.SelectQueryService.SelectQuery<Usuario>('users', this.userId)?.subscribe({
      next: (res: Usuario) => {
        this.resultadoUsuario = res;
      },
      error: (err) => {
        console.error('Error al obtener el álbum:', err);
      }
    });
  }
   checkSiSigoAlUsuario() {
    this.checkService.SelectQuery<boolean[]>('me/following/contains', {
      type: 'user',
      ids: this.userId
    }).subscribe({
      next: (res: boolean[]) => {
        this.meSigue = res[0];
        console.log(this.meSigue)
      },
      error: (err) => {
        console.error('Error verificando si sigue al usuario:', err);
      }
    });
  }
}
