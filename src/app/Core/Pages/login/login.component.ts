import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule, ReactiveFormsModule,Validators,FormGroup,FormControl} from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [MatCardModule, 
    MatFormFieldModule,
    MatIconModule,
    MatInputModule, 
    MatButtonModule,
    FormsModule,
    ReactiveFormsModule,
    ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {

  //Formulario Login FormGroup
  FormularioLogin = new FormGroup({
    usuario: new FormControl('',[Validators.required, Validators.email]),
    password: new FormControl('',Validators.required)
  });

  //Datos del Login
  LoginDatos : 
  {
    usuario: string,
    password: string
  } | any;


  Enviar()
  {
    if(this.FormularioLogin.valid) //Si el formulario es valido...
      {
        
        console.log(this.FormularioLogin.value); 

        //Introduzco los datos a los datos del login
        this.LoginDatos =   
        {
          usuario: this.FormularioLogin.get('usuario')?.value,
          password: this.FormularioLogin.get('password')?.value
        }



        this.FormularioLogin.reset(); //Reinicio el formulario

      }
  }

}
