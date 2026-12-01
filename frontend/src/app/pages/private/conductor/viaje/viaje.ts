import { Component, inject, Input, OnInit, signal } from '@angular/core';
import { Viaje as ViajeModel } from '../../../../models/viaje';
import { CargadorViajes } from '../../../../components/cargador-viajes/cargador-viajes';
import { toast, NgxSonnerToaster } from 'ngx-sonner';
import { ActivatedRoute, Router } from '@angular/router';
import { ViajesService } from '../../../../services/viajes.service';
import { HttpErrorResponse } from '@angular/common/http';
import { Parada } from '../../../../models/parada';
import { Location } from '@angular/common';


@Component({
  selector: 'app-viaje',
  imports: [CargadorViajes, NgxSonnerToaster],
  templateUrl: './viaje.html',
  styleUrl: './viaje.css',
})
export class Viaje implements OnInit {
  private viajeService = inject(ViajesService);
  private router = inject(Router);
  private location = inject(Location);

  @Input() id!: string;
  viaje = signal<ViajeModel | null>(null);
  loading = signal<boolean>(false);

  get paradasOrdenadas(): Parada[] {
    return [...(this.viaje()?.paradas ?? [])].sort((paradaA, paradaB) => paradaA.orden - paradaB.orden);
  }

  ngOnInit(): void {
    this.loading.set(true);
    this.viajeService.obtenerViajeUsuario(Number(this.id))
      .subscribe({
        next: (viaje) => {
          this.viaje.set(viaje);
          this.loading.set(false);
        },
        error: (error: HttpErrorResponse) => {
          this.loading.set(false);
          if (error.status === 404 || error.status === 403) {
            this.router.navigate(['/private/misViajes/conductor']).then(() => {
              toast.error('viaje no encontrado');
            });
          }
        }
      });
  }

  formatearHora(hora?: string | null): string {
    return hora ? hora.slice(0, 5) : '-';
  }

  formatearFecha(fecha?: string): string {
    if (!fecha) {
      return '-';
    }

    const partes = /^(\d{4})-(\d{2})-(\d{2})$/.exec(fecha);
    return partes ? `${partes[3]}/${partes[2]}/${partes[1]}` : fecha;
  }

  goBack():void{
    this.location.back();
  }
}
