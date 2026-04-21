import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  standalone: false,
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  nombre: string = '';
  email: string = '';
  mensaje: string = '';

  enviar() {
    console.log('Nombre:', this.nombre);
    console.log('Email:', this.email);
    console.log('Mensaje:', this.mensaje);

    alert('Mensaje enviado correctamente');

    this.nombre = '';
    this.email = '';
    this.mensaje = '';
  }
}
