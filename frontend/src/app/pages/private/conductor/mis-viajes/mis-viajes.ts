import { Component, inject, OnInit, signal } from '@angular/core';
import { ViajesService } from '../../../../services/viajes.service';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Viaje } from '../../../../models/viaje';
import { toast, NgxSonnerToaster } from 'ngx-sonner';
import { ViajeCard } from '../../../../components/viaje-card/viaje-card';
import { CargadorViajes } from '../../../../components/cargador-viajes/cargador-viajes';
import { HttpErrorResponse } from '@angular/common/http';
import { obtenerMensajeErrorAutenticacion } from '../../../../utils/auth-error-message';

type Selector = "hoy" | "futuros";

@Component({
  selector: 'app-mis-viajes',
  imports: [RouterLink, NgxSonnerToaster, ViajeCard, CargadorViajes],
  templateUrl: './mis-viajes.html',
  styleUrl: './mis-viajes.css',
})
export class MisViajes implements OnInit {
  private viajesService = inject(ViajesService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  loading = signal<boolean>(false);
  viajes!: Viaje[];
  viajesVisibles = signal<Viaje[]>([]);
  selector = signal<Selector>("hoy");

  fechaActual = new Date().toLocaleDateString('sv-SE');

  private obtenerViajesConductor(): void {
    this.loading.set(true);
    this.viajesService.obtenerViajesUsuario()
      .subscribe({
        next: (response) => {
          this.viajes = response;
          if (this.selector() == "hoy") {
            this.viajesVisibles.set(this.viajes.filter(v => v.fecha == this.fechaActual));
          } else {
            this.viajesVisibles.set(this.viajes.filter(v => v.fecha != this.fechaActual));
          }
          this.loading.set(false);
        },
        error: (err) => {
          console.error('Error al obtener datos:', err);
          this.loading.set(false);
        }
      });
  }

  ngOnInit(): void {
    this.leerQueryParams();
    this.obtenerViajesConductor();
  }

  cambiarSelector(): void {
    if (this.selector() == "hoy") {
      this.selector.set("futuros");
      this.viajesVisibles.set(this.viajes.filter(v => v.fecha != this.fechaActual));
      this.modificarQueryParams();
      return;
    }

    this.selector.set("hoy");
    this.modificarQueryParams();
    this.viajesVisibles.set(this.viajes.filter(v => v.fecha == this.fechaActual));
  }

  iniciarViaje(id: number): void {
    this.viajesService.iniciarViaje(id).subscribe({
      next: () => {
        this.actualizarEstadoViaje(id, 'en curso');
      },
      error: (error: HttpErrorResponse) => {
        toast.error(obtenerMensajeErrorAutenticacion(error, 'No se pudo iniciar el viaje.'));
      }
    });
  }

  finalizarViaje(id: number): void {
    this.viajesService.finalizarViaje(id).subscribe({
      next: () => {
        this.actualizarEstadoViaje(id, 'finalizado');
      },
      error: (error: HttpErrorResponse) => {
        toast.error(obtenerMensajeErrorAutenticacion(error, 'No se pudo finalizar el viaje.'));
      }
    });
  }

  private actualizarEstadoViaje(id: number, estado: NonNullable<Viaje['estado']>): void {
    this.viajes = this.viajes.map((viaje) => viaje.id === id ? { ...viaje, estado } : viaje);
    this.viajesVisibles.update((viajes) => viajes.map((viaje) => viaje.id === id ? { ...viaje, estado } : viaje));
  }

  private modificarQueryParams(): void {
    let queryParams: { selector?: Selector } = {}
    if (this.selector() != "hoy") {
      queryParams = {
        selector: this.selector()
      }
    }
    this.router.navigate([], {
      queryParams: queryParams,
      relativeTo: this.route
    });
  }

  private leerQueryParams(): void {
    this.route.queryParams.subscribe(params => {
      if (params["selector"]) {
        this.selector.set(params["selector"]);
      }
    });
  }
}
