import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CargadorViajes } from '../../components/cargador-viajes/cargador-viajes';

@Component({
  selector: 'app-error',
  imports: [CargadorViajes, RouterLink],
  templateUrl: './error.html',
  styleUrl: './error.css',
})
export class Error {}
