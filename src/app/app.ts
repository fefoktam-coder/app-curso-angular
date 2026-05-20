import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  titulo = 'Mi primera aplicación Angular';

  nombre = 'Fede';

  motivo = 'Quiero aprender Angular para desarrollar aplicaciones frontend modernas.';

  mensaje = 'Angular moderno funciona correctamente 🚀';

}