import { Routes } from '@angular/router';
import { HomeComponent } from './Core/Pages/home/home.component';
import { LoginComponent } from './Core/Pages/login/login.component';
import { PrivacyComponent } from './Core/Pages/privacy/privacy.component';
import { SpotifyCallbackComponent } from './Core/Services/Spotify/spotify-callback/spotify-callback.component';
export const routes: Routes = 
[
    {path: 'Home', component: HomeComponent },
    {path: 'Privacy', component:PrivacyComponent},
    {path: 'Login', component: LoginComponent},
    {path: 'Callback', component: SpotifyCallbackComponent},
    {path: '', redirectTo: '/Home', pathMatch: 'full'},
    // Ejemplo {path: 'detail/:id', component: HeroDetailComponent },
];
