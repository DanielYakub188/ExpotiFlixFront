import { Component,Input } from '@angular/core';
import { MyPlaylistsResponse } from '../../Models/myplaylist-response';
import { Playlist } from '../../Models/myplaylist-response';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-playlist-card-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './playlist-card-profile.component.html',
  styleUrl: './playlist-card-profile.component.scss'
})
export class PlaylistCardProfileComponent {
   @Input() playlists: Playlist[] = [];
   @Input() tituloTexto : string='';

}
