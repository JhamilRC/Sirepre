// qr-scanner.component.ts
import { Component, ViewChild, AfterViewInit, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ZXingScannerModule, ZXingScannerComponent } from '@zxing/ngx-scanner';
import { BarcodeFormat } from '@zxing/library';

@Component({
  standalone: true,
  selector: 'app-qr-scanner',
  templateUrl: './qr-scanner.component.html',
  imports: [
    CommonModule,
    ZXingScannerModule
  ]
})
export class QrScannerComponent {
  @ViewChild('scannerContainer') container!: ElementRef<HTMLDivElement>;
  scanEnabled = false;
  currentDevice?: MediaDeviceInfo;
  allowedFormats: BarcodeFormat[] = [BarcodeFormat.QR_CODE];
  

  async startScanner() {
    this.scanEnabled = true;
    const el = this.container.nativeElement;
    el.classList.add('fullscreen');
    if (el.requestFullscreen) {
      await el.requestFullscreen();
    } else if ((el as any).webkitRequestFullScreen) {
      (el as any).webkitRequestFullScreen();
    }
  }

  async stopScanner() {
    this.scanEnabled = false;
    const el = this.container.nativeElement;
    el.classList.remove('fullscreen');
    if (document.fullscreenElement) {
      await document.exitFullscreen();
    }
  }

  onScanSuccess(result: string) {
    console.log('QR detectado:', result);
    this.stopScanner();
    // …más lógica…
  }
}