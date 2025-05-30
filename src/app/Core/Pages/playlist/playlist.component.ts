import { Component } from '@angular/core';
import { Playlist } from '../../../Shared/Models/myplaylist-response';
import { RouterLink,ActivatedRoute } from '@angular/router'; 
import { GetSelectAlbumArtistTrackService } from '../../Services/General/Busquedas/Get-Select-Album-Artist-Track/Get-Select-Album-Artist-Track.service';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-playlist',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './playlist.component.html',
  styleUrl: './playlist.component.scss'
})
export class PlaylistComponent {
    constructor(private route: ActivatedRoute, private SelectQueryService: GetSelectAlbumArtistTrackService) { }
  
  playlistId : string = ' ';
  resultadoPlaylist: Playlist | null = null;
  ngOnInit(){
    this.recogerId();
    this.viewSelectedPlaylist()
  }

  recogerId() {
    this.route.paramMap.subscribe(parametro => {
      this.playlistId = parametro.get('id') || '';
    })
  }
  viewSelectedPlaylist() {
    this.SelectQueryService.SelectQuery<Playlist>('playlists', this.playlistId)?.subscribe({
      next: (res: Playlist) => {
        this.resultadoPlaylist = res;
        console.log(this.resultadoPlaylist);
      },
      error: (err) => {
        console.error('Error al obtener el álbum:', err);
      }
    });
  }
}
