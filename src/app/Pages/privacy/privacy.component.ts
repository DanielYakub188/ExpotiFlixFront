import { Component } from '@angular/core';
import { MatCard } from '@angular/material/card';

import { MatCardModule } from '@angular/material/card';
import { MatFormField, MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';  // Importar el divider
import { MatExpansionModule } from '@angular/material/expansion';  // Importar el expansion panel
import { MatListModule } from '@angular/material/list';  // Importar las listas
import { ReactiveFormsModule } from '@angular/forms';  // Si usas formularios reactivos, lo necesitas

import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-privacy',
  standalone: true,
  imports: [MatCard,
    MatCardModule,
    MatFormField,
    MatFormFieldModule, 
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatDividerModule,
    MatExpansionModule,
    MatListModule,
    ReactiveFormsModule,
    RouterLink
  ],
  templateUrl: './privacy.component.html',
  styleUrl: './privacy.component.scss'
})
export class PrivacyComponent {

}
