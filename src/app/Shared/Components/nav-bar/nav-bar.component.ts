import { Component } from '@angular/core';
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatIcon, MatIconModule} from '@angular/material/icon';
import {MatDividerModule} from '@angular/material/divider';
import {MatButton, MatButtonModule} from '@angular/material/button';
import { OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SpotifyService } from '../../../Core/Services/Spotify/spotify.service';
@Component({
  selector: 'app-nav-bar',
  standalone: true,
  imports: [MatToolbarModule,MatButtonModule,MatIconModule,MatButtonModule,RouterLink],
  templateUrl: './nav-bar.component.html',
  styleUrl: './nav-bar.component.scss'
})
export class NavBarComponent {
  constructor(private spotifyService: SpotifyService){}
  results: any = [];
  
  ngOnInit()
  { 
    this.spotifyService.getQueryMe().subscribe(
    {
      next:(res:any) => {
        this.results = res
        console.log(this.results)
      },
      error:(err)=>
        {
          console.log('Error al solicitar',err)
        }
    })  
  }
}