import { Component, OnInit, signal } from '@angular/core';
import { Chart } from 'chart.js/auto';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {


  ngOnInit(): void {
    const dados = [
      { categoria: 'Mouse', valor: 100 },
      { categoria: 'Teclado', valor: 87 },
      { categoria: 'Mouse Pad', valor: 130 },
      { categoria: 'Placa de Video', valor: 24 },
      { categoria: 'Gabinete', valor: 43 }
    ];

    const labels = dados.map(v => v.categoria);
    const valores = dados.map(h => h.valor);

    new Chart('barChart', {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [
          {
            label: 'Categorias Mais Vendidas',
            data: valores,
            backgroundColor: 'rgba(31, 82, 146, 0.6)'
          }
        ]
      },
      options: {
        responsive: true,
        scales: {
          y: {
            beginAtZero: true
          }
        }
      }
    });
  }
}
