import { AfterViewInit, Component, ElementRef, inject, Input, OnDestroy, signal, ViewChild } from '@angular/core';
import { ViajesService } from '../../../../services/viajes.service';
import { CargadorViajes } from '../../../../components/cargador-viajes/cargador-viajes';
import { BrowserQRCodeReader, IScannerControls } from '@zxing/browser';
import { Validacion as ValidacionModel } from '../../../../models/validacion';
import { HttpErrorResponse } from '@angular/common/http';
import { obtenerMensajeErrorAutenticacion } from '../../../../utils/auth-error-message';

type Paso = "escaneo" | "validacion" | "exito" | "error";
@Component({
  selector: 'app-validacion',
  imports: [CargadorViajes],
  templateUrl: './validacion.html',
  styleUrl: './validacion.css',
})
export class Validacion implements AfterViewInit, OnDestroy {
  private viajeService = inject(ViajesService);
  private lectorQr = new BrowserQRCodeReader();
  private controlesEscaner?: IScannerControls;
  @Input() id!: string;
  @ViewChild('camaraQr') camaraQr!: ElementRef<HTMLVideoElement>;

  paso = signal<Paso>("escaneo");
  mensaje = signal<string>('');
  token = signal<string>('');

  ngAfterViewInit(): void {
    this.iniciarEscaneo();
  }

  ngOnDestroy(): void {
    this.controlesEscaner?.stop();
  }

  private async iniciarEscaneo(): Promise<void> {
    try {
      this.controlesEscaner = await this.lectorQr.decodeFromVideoDevice(
        undefined,
        this.camaraQr.nativeElement,
        (resultado, _error, controles) => {
          if (!resultado || this.paso() !== 'escaneo') {
            return;
          }

          controles.stop();
          this.token.set(resultado.getText());
          this.validarBillete();
        },
      );
    } catch {
      this.mensaje.set('No se ha podido acceder a la cámara. Revise los permisos del navegador.');
    }
  }

  validarBillete(): void {
    this.paso.set('validacion');
    let validacion: ValidacionModel = {token: this.token()};
    this.viajeService.validarReservaViaje(Number(this.id), validacion)
    .subscribe({
      next: () => {
        this.paso.set("exito");
        this.mensaje.set("Reserva escaneada correctamente");
      },
        error: (error: HttpErrorResponse) => {
          this.paso.set("error");
          this.mensaje.set(obtenerMensajeErrorAutenticacion(error, 'No se ha podido validar el billete.'));
        }
    });
  }

  reiniciar():void{
    this.token.set('');
    this.mensaje.set('');
    this.paso.set("escaneo");
    setTimeout(() => this.iniciarEscaneo());
  }
}
