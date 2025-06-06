import { Component} from '@angular/core';
import { CommonModule } from '@angular/common';
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatIcon, MatIconModule} from '@angular/material/icon';
import {MatDividerModule} from '@angular/material/divider';
import {MatButton, MatButtonModule} from '@angular/material/button';
import { OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SpotifyService } from '../../../Core/Services/Spotify/spotify.service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-nav-bar',
  standalone: true,
  imports: [MatToolbarModule,CommonModule,MatButtonModule,MatIconModule,MatButtonModule,RouterLink],
  templateUrl: './nav-bar.component.html',
  styleUrl: './nav-bar.component.scss'
})
export class NavBarComponent {
  constructor(public spotifyService: SpotifyService, private router: Router){}
  results: any = [];
    logout() {
    this.spotifyService.logout();
    this.router.navigate(['/Login']);
  }
}