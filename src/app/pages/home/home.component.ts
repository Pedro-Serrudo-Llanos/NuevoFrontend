import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { MenuComponent } from '../../commons/menu/menu.component';
import { RouterLink } from "@angular/router";
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [ FormsModule, CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

  private http = inject(HttpClient);
  items: any[] = [];

  // 🟦 FORMULARIO PARA POST/PUT
  bicicleta = {
    id: 0,
    marca: '',
    tipo: '',
    precio: 0,
    disponible: false
  };

  isEditing = false; // Saber si estamos creando o editando

  constructor() {
    this.getBicicletas();
  }

  // GET LISTA
  getBicicletas() {
    this.http.get('http://localhost:8080/bicicletas').subscribe(data => {
      this.items = data as any[];
    });
  }

  // GET POR ID
  getBicicletaById(id: number) {
    this.http.get(`http://localhost:8080/bicicletas/${id}`).subscribe(data => {
      console.log(data);
    });
  }

  // POST
  postBicicleta() {
    this.http.post('http://localhost:8080/bicicletas', this.bicicleta)
      .subscribe(() => {
        this.getBicicletas();
        this.reset();
      });
  }

  // PUT
  putBicicleta() {
    this.http.put(`http://localhost:8080/bicicletas/${this.bicicleta.id}`, this.bicicleta)
      .subscribe(() => {
        this.getBicicletas();
        this.reset();
      });
  }

  // DELETE
  deleteBicicleta(id: number) {
    this.http.delete(`http://localhost:8080/bicicletas/${id}`)
      .subscribe(() => {
        this.items = this.items.filter(item => item.id !== id);
      });
  }

  // 🟦 Iniciar Edición
  startEdit(item: any) {
    this.isEditing = true;
    this.bicicleta = { ...item }; // Clonar datos en el formulario
  }

  // 🟦 Resetear formulario
  reset() {
    this.isEditing = false;
    this.bicicleta = {
      id: 0,
      marca: '',
      tipo: '',
      precio: 0,
      disponible: false
    };
  }

}
