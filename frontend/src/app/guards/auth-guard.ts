import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route: ActivatedRouteSnapshot) => {
  const router = inject(Router);
  const authService = inject(AuthService);
  const usuario = authService.currentUserData.value;

  if (!usuario) {
    router.navigate(["/inicio-sesion"]);
    return false;
  }

  const rolesPermitidos = route.data['roles'] as string[] | undefined;
  if (rolesPermitidos && !rolesPermitidos.includes(usuario.rol)) {
    let paginaInicio = "";
    switch (usuario.rol) {
      case "administrador":
        paginaInicio = "/private/usuarios"
        break;
      case "coordinador empresa":
        paginaInicio = "/private/viajes/coordinador";
        break;
      case "pasajero":
        paginaInicio = "/private/viajes/pasajero/buscar"
        break;
      case "conductor":
        paginaInicio = "/private/misViajes/conductor"
        break;
      default:
        paginaInicio = "/private"
        break;
    }

    return router.createUrlTree([paginaInicio]);
  }

  return true;
};
