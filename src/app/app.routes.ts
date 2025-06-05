import { Routes } from '@angular/router';
import { HomeComponent } from './Pages/home/home.component';
import { LoginComponent } from './Pages/login/login.component';
import { PrivacyComponent } from './Pages/privacy/privacy.component';
import { SpotifyCallbackComponent } from './Core/Services/Spotify/spotify-callback/spotify-callback.component';
import { SearchComponent } from './Pages/search/search.component';
import { PerfilUsuarioComponent } from './Pages/perfil-usuario/perfil-usuario.component';
import { AlbumComponent } from './Pages/album/album.component';
import { ArtistComponent } from './Pages/artist/artist.component';
import { PlaylistComponent } from './Pages/playlist/playlist.component';
import { UserComponent } from './Pages/user/user.component';
export const routes: Routes =
    [
        { path: '', redirectTo: '/Login', pathMatch: 'full' },
        { path: 'Home', component: HomeComponent },
        { path: 'Search', component: SearchComponent },
        { path: 'Privacy', component: PrivacyComponent },
        { path: 'Login', component: LoginComponent },
        { path: 'Callback', component: SpotifyCallbackComponent },
        { path: 'Profile', component: PerfilUsuarioComponent },
        { path: 'Album/:id', component: AlbumComponent }, //Ruta Album ID
        { path: 'Artist/:id', component: ArtistComponent },//Ruta artista ID
        { path: 'Playlist/:id', component: PlaylistComponent }, //Ruta playlist ID
        { path: 'User/:id',component: UserComponent},
        // Ejemplo {path: 'detail/:id', component: HeroDetailComponent },
    ];
