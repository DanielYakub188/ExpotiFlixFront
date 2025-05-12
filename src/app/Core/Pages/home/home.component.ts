import { Component } from '@angular/core';
import { MatCard, MatCardContent, MatCardHeader, MatCardTitle } from '@angular/material/card';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [MatCard,MatCardHeader,MatCardContent,MatCardTitle,CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  
  //Objetos principales, el usuario autentificado y el auth object
  authObject: string | null = null
  userAuthenticated: boolean = false;

  //
  constructor(){}

  //Componente de inicio
  ngOnInit():void
  {
    const authObjectJson = localStorage.getItem('auth_object')
    if(authObjectJson)
      {
        this.authObject = JSON.parse(authObjectJson)
        this.userAuthenticated = true
      }
  }



}
