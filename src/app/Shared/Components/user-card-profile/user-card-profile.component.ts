import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { Usuario } from '../../../Core/Pages/perfil-usuario/usuario';
@Component({
  selector: 'app-user-card-profile',
  standalone: true,
  imports: [MatCardModule],
  templateUrl: './user-card-profile.component.html',
  styleUrl: './user-card-profile.component.scss'
})
export class UserCardProfileComponent {
    results: Usuario | null = null;
}
