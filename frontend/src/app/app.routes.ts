import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
    {
        path: '', loadComponent: () => import('./pages/landing-page/landing-page').then(m => m.LandingPage),
    },
    {
        path: 'registro', loadComponent: () => import('./pages/registro/registro').then(m => m.Registro),
    },

    {
        path: 'inicio-sesion', loadComponent: () => import('./pages/inicio-sesion/inicio-sesion').then(m => m.InicioSesion),
    },
    {
        path: 'forgot-password', loadComponent: () => import('./pages/forgot-password/forgot-password').then(m => m.ForgotPassword),
    },
    {
        path: 'reset-password', loadComponent: () => import('./pages/reset-password/reset-password').then(m => m.ResetPassword),
    },
    {
        path: 'private',
        loadComponent: () => import('./pages/private/layout/layout').then(m => m.Layout),
        children: [
            {
                path: 'usuarios',
                loadComponent: () => import('./pages/private/administrador/usuarios/usuarios').then(m => m.Usuarios),
                canActivate: [authGuard],
                data: { roles: ['administrador'] }
            },
            {
                path: 'usuarios/crear',
                loadComponent: () => import('./pages/private/administrador/crear-usuario/crear-usuario').then(m => m.CrearUsuario),
                canActivate: [authGuard],
                data: { roles: ['administrador'] }
            },
            {
                path: 'usuarios/editar/:id',
                loadComponent: () => import('./pages/private/administrador/editar-usuario/editar-usuario').then(m => m.EditarUsuario),
                canActivate: [authGuard],
                data: { roles: ['administrador'] }
            },
            {
                path: 'empresas',
                loadComponent: () => import('./pages/private/administrador/empresas/empresas').then(m => m.Empresas),
                canActivate: [authGuard],
                data: { roles: ['administrador'] }
            },
            {
                path: 'empresas/crear',
                loadComponent: () => import('./pages/private/administrador/crear-empresa/crear-empresa').then(m => m.CrearEmpresa),
                canActivate: [authGuard],
                data: { roles: ['administrador'] }
            },
            {
                path: 'empresas/editar/:id',
                loadComponent: () => import('./pages/private/administrador/editar-empresa/editar-empresa').then(m => m.EditarEmpresa),
                canActivate: [authGuard],
                data: { roles: ['administrador'] }
            },
            {
                path: 'autobuses',
                loadComponent: () => import('./pages/private/coordinador-empresa/autobuses/autobuses').then(m => m.Autobuses),
                canActivate: [authGuard],
                data: { roles: ['coordinador empresa'] }
            },
            {
                path: 'autobuses/crear',
                loadComponent: () => import('./pages/private/coordinador-empresa/crear-autobus/crear-autobus').then(m => m.CrearAutobus),
                canActivate: [authGuard],
                data: { roles: ['coordinador empresa'] }
            },
            {
                path: 'autobuses/editar/:id',
                loadComponent: () => import('./pages/private/coordinador-empresa/editar-autobus/editar-autobus').then(m => m.EditarAutobus),
                canActivate: [authGuard],
                data: { roles: ['coordinador empresa'] }
            },
            {
                path: 'viajes/coordinador',
                loadComponent: () => import('./pages/private/coordinador-empresa/viajes-coordinador/viajes-coordinador').then(m => m.ViajesCoordinador),
                canActivate: [authGuard],
                data: { roles: ['coordinador empresa'] }
            },
            {
                path: 'viajes/coordinador/crear',
                loadComponent: () => import('./pages/private/coordinador-empresa/crear-viaje/crear-viaje').then(m => m.CrearViaje),
                canActivate: [authGuard],
                data: { roles: ['coordinador empresa'] }
            },
            {
                path: 'viajes/coordinador/editar/:id',
                loadComponent: () => import('./pages/private/coordinador-empresa/editar-viaje/editar-viaje').then(m => m.EditarViaje),
                canActivate: [authGuard],
                data: { roles: ['coordinador empresa'] }
            },
            {
                path: 'viajes/pasajero/buscar',
                loadComponent: () => import('./pages/private/pasajero/buscar-viajes/buscar-viajes').then(m => m.BuscarViajes),
                canActivate: [authGuard],
                data: { roles: ['pasajero'] }
            },
            {
                path: 'misViajes',
                loadComponent: () => import('./pages/private/pasajero/mis-viajes/mis-viajes').then(m => m.MisViajes),
                canActivate: [authGuard],
                data: { roles: ['pasajero'] }
            },
            {
                path: 'viaje/:id',
                loadComponent: () => import('./pages/private/pasajero/viaje/viaje').then(m => m.Viaje),
                canActivate: [authGuard],
                data: { roles: ['pasajero'] }
            },
            {
                path: 'viaje/reservar/:id',
                loadComponent: () => import('./pages/private/pasajero/reservar-viaje/reservar-viaje').then(m => m.ReservarViaje),
                canActivate: [authGuard],
                data: { roles: ['pasajero'] }
            },
            {
                path: 'misViajes/conductor',
                loadComponent: () => import('./pages/private/conductor/mis-viajes/mis-viajes').then(m => m.MisViajes),
                canActivate: [authGuard],
                data: { roles: ['conductor'] }
            },
            {
                path: 'misViajes/conductor/viaje/:id',
                loadComponent: () => import('./pages/private/conductor/viaje/viaje').then(m => m.Viaje),
                canActivate: [authGuard],
                data: { roles: ['conductor'] }
            },
            {
                path: 'validacion/viaje/:id',
                loadComponent: () => import('./pages/private/conductor/validacion/validacion').then(m => m.Validacion),
                canActivate: [authGuard],
                data: { roles: ['conductor'] }
            },
        ],
    },
    {
        path: '**',
        loadComponent: () => import('./pages/error/error').then(m => m.Error),
    },
];
