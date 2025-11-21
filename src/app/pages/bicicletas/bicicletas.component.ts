import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-bicicletas',
  imports: [CommonModule, FormsModule],
  templateUrl: './bicicletas.component.html',
  styleUrls: ['./bicicletas.component.css']
})
export class BicicletasComponent {

  private http = inject(HttpClient);
  items: any[] = [];

  bicicleta = {
    id: 0,
    marca: '',
    tipo: '',
    precio: 0,
    disponible: false
  };

  isEditing = false;

  constructor() {
    this.getBicicletas();
  }

  /** GET ALL */
  getBicicletas() {
    this.http.get('http://localhost:8080/bicicletas')
      .subscribe(data => {
        this.items = data as any[];
      });
  }

  /** GET ONE */
  getBicicletaById(id: number) {
    this.http.get(`http://localhost:8080/bicicletas/${id}`)
      .subscribe(data => {
        console.log("DETALLE DE LA BICICLETA:", data);
        alert(JSON.stringify(data, null, 2));
      });
  }

  /** ACTIVAR MODO EDICIÓN */
  startEdit(item: any) {
    this.isEditing = true;
    this.bicicleta = { ...item };
  }

  /** REINICIAR FORM */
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

  /** POST */
  postBicicleta() {
    this.http.post('http://localhost:8080/bicicletas', this.bicicleta)
      .subscribe(() => {
        this.getBicicletas();
        this.reset();
      });
  }

  /** PUT */
  putBicicleta() {
    this.http.put(`http://localhost:8080/bicicletas/${this.bicicleta.id}`, this.bicicleta)
      .subscribe(() => {
        this.getBicicletas();
        this.reset();
      });
  }

  /** DELETE */
  deleteBicicleta(id: number) {
    if (!confirm("¿Seguro que desea eliminar esta bicicleta?")) return;

    this.http.delete(`http://localhost:8080/bicicletas/${id}`)
      .subscribe(() => {
        this.items = this.items.filter(item => item.id !== id);
      });
  }

}
