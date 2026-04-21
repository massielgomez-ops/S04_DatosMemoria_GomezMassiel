import { Component } from '@angular/core';

@Component({
  selector: 'app-courses',
  standalone: false,
  templateUrl: './courses.html',
  styleUrl: './courses.css',
})
export class Courses {
  series = [
    { id: 1, nombre: 'Dark', temporadas: 3, genero: 'Ciencia ficcion' },
    { id: 2, nombre: 'Stranger Things', temporadas: 4, genero: 'Drama' },
    { id: 3, nombre: 'The Office', temporadas: 9, genero: 'Comedia' },
  ];

  formulario = {
    nombre: '',
    temporadas: null as number | null,
    genero: '',
  };

  editandoId: number | null = null;
  private siguienteId = 4;

  guardarSerie() {
    if (!this.formulario.nombre || !this.formulario.temporadas || !this.formulario.genero) {
      return;
    }

    if (this.editandoId !== null) {
      const indice = this.series.findIndex((serie) => serie.id === this.editandoId);

      if (indice !== -1) {
        this.series[indice] = {
          id: this.editandoId,
          nombre: this.formulario.nombre,
          temporadas: this.formulario.temporadas,
          genero: this.formulario.genero,
        };
      }
    } else {
      this.series.push({
        id: this.siguienteId++,
        nombre: this.formulario.nombre,
        temporadas: this.formulario.temporadas,
        genero: this.formulario.genero,
      });
    }

    this.limpiarFormulario();
  }

  editarSerie(id: number) {
    const serie = this.series.find((item) => item.id === id);

    if (!serie) {
      return;
    }

    this.formulario = {
      nombre: serie.nombre,
      temporadas: serie.temporadas,
      genero: serie.genero,
    };

    this.editandoId = id;
  }

  eliminarSerie(id: number) {
    this.series = this.series.filter((serie) => serie.id !== id);

    if (this.editandoId === id) {
      this.limpiarFormulario();
    }
  }

  cancelarEdicion() {
    this.limpiarFormulario();
  }

  private limpiarFormulario() {
    this.formulario = {
      nombre: '',
      temporadas: null,
      genero: '',
    };

    this.editandoId = null;
  }
}
