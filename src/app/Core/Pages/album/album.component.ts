import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { GetSelectAlbumArtistTrackService } from '../../Services/General/Busquedas/Get-Select-Album-Artist-Track/Get-Select-Album-Artist-Track.service';
import { Album } from '../../../Shared/Models/tracks';
import { MatIcon } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { PipeDdMmYyyyPipe } from '../../../Shared/Pipes/formato-dia-mes-año/pipe-dd-mm-yyyy.pipe';
import { CommonModule, DatePipe } from '@angular/common';
import { Pipe } from '@angular/core';
@Component({
  selector: 'app-album',
  standalone: true,
  imports: [MatIcon,RouterLink,PipeDdMmYyyyPipe,DatePipe,CommonModule],
  templateUrl: './album.component.html',
  styleUrl: './album.component.scss'
})
export class AlbumComponent {
  constructor(private route: ActivatedRoute, private SelectQueryService: GetSelectAlbumArtistTrackService) { }
  albumId: string = '';
  resultadoAlbum: Album | null = null;
  tipos =
    [
      'albums',
      'artists',
      'tracks'
    ];
  totalTiempo: number = 0;
  ngOnInit() {
    this.recogerId();
    this.viewSelectedAlbum();
  }

  viewSelectedAlbum() {
    this.SelectQueryService.SelectQuery<Album>('albums', this.albumId)?.subscribe({
      next: (res: Album) => {
        this.resultadoAlbum = res;
        console.log(this.resultadoAlbum)
      },
      error: (err) => {
        console.error('Error al obtener el álbum:', err);
      }
    });
  }



  recogerId() {
    this.route.paramMap.subscribe(parametro => {
      this.albumId = parametro.get('id') || '';
      console.log('id del album:', this.albumId);
    })
  }
}

