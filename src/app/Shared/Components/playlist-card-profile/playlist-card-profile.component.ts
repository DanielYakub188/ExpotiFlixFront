import { Component,Input } from '@angular/core';
import { MyPlaylistsResponse } from '../../Models/myplaylist-response';
import { Playlist } from '../../Models/myplaylist-response';
import { CommonModule } from '@angular/common';

//Import Pipe
import { PrivacidadPipePipe } from '../../Pipes/privacidad-pipe/privacidad-pipe.pipe';
@Component({
  selector: 'app-playlist-card-profile',
  standalone: true,
  imports: [CommonModule,PrivacidadPipePipe],
  templateUrl: './playlist-card-profile.component.html',
  styleUrl: './playlist-card-profile.component.scss'
})
export class PlaylistCardProfileComponent {
   @Input() playlists: Playlist[] = [];
   @Input() tituloTexto : string='';

}
