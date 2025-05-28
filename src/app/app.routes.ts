import { Routes } from '@angular/router';
import { HomeComponent } from './Core/Pages/home/home.component';
import { LoginComponent } from './Core/Pages/login/login.component';
import { PrivacyComponent } from './Core/Pages/privacy/privacy.component';
import { SpotifyCallbackComponent } from './Core/Services/Spotify/spotify-callback/spotify-callback.component';
import { SearchComponent } from './Core/Pages/search/search.component';
import { PerfilUsuarioComponent } from './Core/Pages/perfil-usuario/perfil-usuario.component';
import { AlbumComponent } from './Core/Pages/album/album.component';
export const routes: Routes = 
[
    {path: '', redirectTo: '/Login', pathMatch: 'full'},
    {path: 'Home', component: HomeComponent },
    {path: 'Search', component:SearchComponent},
    {path: 'Privacy', component:PrivacyComponent},
    {path: 'Login', component: LoginComponent},
    {path: 'Callback', component: SpotifyCallbackComponent},
    {path: 'Profile', component: PerfilUsuarioComponent},
    { path: 'Album/:id', component: AlbumComponent }, //Ruta Album ID
    // Ejemplo {path: 'detail/:id', component: HeroDetailComponent },
];
