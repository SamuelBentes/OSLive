import { Component, OnInit } from '@angular/core';
import { TAM } from 'src/app/Bibliotecas/Constantes';

@Component({
  selector: 'app-infortivo-paginacao',
  templateUrl: './infortivo-paginacao.component.html',
  styleUrls: ['./infortivo-paginacao.component.css']
})
export class InfortivoPaginacaoComponent implements OnInit {
  public title: string = "Determine a Página Vítima";
  
  TAM: number = TAM;

  constructor() { }

  ngOnInit(): void {
  }

}
