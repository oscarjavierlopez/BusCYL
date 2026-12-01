import { Component, computed, ElementRef, inject, signal, ViewChild } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthResponse } from '../../../models/auth-response';
import { AuthService } from '../../../services/auth.service';

declare const Swal: {
  fire: (options: {
    title: string;
    icon: 'warning';
    showCancelButton: boolean;
    confirmButtonText: string;
    cancelButtonText: string;
    confirmButtonColor: string;
  }) => Promise<{ isConfirmed: boolean }>;
};

@Component({
  selector: 'app-layout',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
  host: {
    '(document:click)': 'cerrarMenuAlPulsarFuera($event)',
    '(document:keydown.escape)': 'cerrarMenuConEscape()',
  },
})
export class Layout {
  private authService = inject(AuthService);
  private router = inject(Router);

  @ViewChild('menuUsuario') menuUsuario!: ElementRef<HTMLElement>;
  @ViewChild('botonUsuario') botonUsuario!: ElementRef<HTMLButtonElement>;

  usuario = signal<AuthResponse | null>(null);
  menuAbierto = signal(false);
  inicialesUsuario = computed(() => {
    const usuario = this.usuario();

    if (!usuario) {
      return '';
    }

    return `${usuario.nombre.trim().charAt(0)}${usuario.apellidos.trim().charAt(0)}`.toUpperCase();
  });

  ngOnInit(): void {
    this.usuario.set(JSON.parse(localStorage.getItem("usuario")!));
  }

  cerrarMenuAlPulsarFuera(evento: MouseEvent): void {
    if (evento.target instanceof Node && !this.menuUsuario.nativeElement.contains(evento.target)) {
      this.menuAbierto.set(false);
    }
  }

  cerrarMenuConEscape(): void {
    if (this.menuAbierto()) {
      this.menuAbierto.set(false);
      this.botonUsuario.nativeElement.focus();
    }
  }

  logout(): void {
    Swal.fire({
      title: '¿desea cerrar sesión?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, cerrar sesión',
      cancelButtonText: 'Cancelar',
      confirmButtonColor: '#bd1934',
    }).then((result) => {
      if (result.isConfirmed) {
        this.authService.logout();
        this.router.navigate(['/inicio-sesion']);
      }
    });
  }
}
