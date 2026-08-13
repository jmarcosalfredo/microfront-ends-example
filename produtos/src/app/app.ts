import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';

interface Produto {
  nome: string;
  valor: number;
  imagem: string;
}

@Component({
  selector: 'app-root',
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  produtos: Produto[] = [
    {
      nome: 'Mouse',
      valor: 87.99,
      imagem: 'https://sony.scene7.com/is/image/sonyglobalsolutions/GG25_MSE-G500_Primary_image?$categorypdpnav$&fmt=png-alpha'
    },
    {
      nome: 'Teclado',
      valor: 119.90,
      imagem: 'https://images.kabum.com.br/produtos/fotos/108087/teclado-mecanico-gamer-logitech-g-pro-com-layout-us-rgb-lightsync-design-tkl-cabo-destacavel-switch-gx-blue-clicky-920-009388_1781724625_gg.jpg'
    },
    {
      nome: 'Mouse Pad',
      valor: 90.90,
      imagem: 'https://images3.kabum.com.br/produtos/fotos/618823/mousepad-gamer-fallen-pantera-pro-grande-45x40-mp-pa-pr-gr_1729276865_gg.jpg'
    },
    {
      nome: 'Place de Video',
      valor: 7000.00,
      imagem: 'https://images.kabum.com.br/produtos/fotos/sync_mirakl/819836/xlarge/Placa-De-Video-Asus-Geforce-RTX-5090-Rog-Astral-Oc-Edition-4x-32gb-512-Bits-2-HDMI-3x-Dp-90yv0lw0-m0na00_1779382743.jpg'
    },
    {
      nome: 'Gabinete',
      valor: 450.90,
      imagem: 'https://img.terabyteshop.com.br/produto/g/gabinete-gamer-superframe-drakor-mid-tower-vidro-temperado-atx-com-4-fans-argb-preto-sf-cs-dkmab4f_251852.jpg'
    }
  ]
}
