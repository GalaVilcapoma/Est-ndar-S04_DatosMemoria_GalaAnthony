import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Videojuego {
  id: number;
  nombre: string;
  plataforma: string;
  anio: number;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: true,
  imports: [CommonModule, FormsModule],
  styleUrl: './app.css'
})
export class App {
  titulo = 'CRUD de Videojuegos';

  videojuegos: Videojuego[] = [];
  siguienteId = 1;

  nombre = '';
  plataforma = '';
  anio: number | null = null;

  editando = false;
  idEditando: number | null = null;

  get idFormulario(): number {
    return this.editando && this.idEditando !== null ? this.idEditando : this.siguienteId;
  }

  guardar(): void {
    const nombreLimpio = this.nombre.trim();
    const plataformaLimpia = this.plataforma.trim();

    if (!nombreLimpio || !plataformaLimpia || this.anio === null) {
      return;
    }

    if (this.editando && this.idEditando !== null) {
      this.videojuegos = this.videojuegos.map((videojuego) =>
        videojuego.id === this.idEditando
          ? {
              ...videojuego,
              nombre: nombreLimpio,
              plataforma: plataformaLimpia,
              anio: this.anio as number
            }
          : videojuego
      );
    } else {
      this.videojuegos.push({
        id: this.siguienteId,
        nombre: nombreLimpio,
        plataforma: plataformaLimpia,
        anio: this.anio as number
      });
      this.siguienteId += 1;
    }

    this.limpiar();
  }

  editar(videojuego: Videojuego): void {
    this.nombre = videojuego.nombre;
    this.plataforma = videojuego.plataforma;
    this.anio = videojuego.anio;
    this.editando = true;
    this.idEditando = videojuego.id;
  }

  eliminar(id: number): void {
    this.videojuegos = this.videojuegos.filter((videojuego) => videojuego.id !== id);

    if (this.idEditando === id) {
      this.limpiar();
    }
  }

  limpiar(): void {
    this.nombre = '';
    this.plataforma = '';
    this.anio = null;
    this.editando = false;
    this.idEditando = null;
  }
}
