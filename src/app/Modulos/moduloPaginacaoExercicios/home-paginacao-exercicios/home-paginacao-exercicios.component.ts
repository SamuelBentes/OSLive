import { Component, OnInit } from '@angular/core';
import { Processo } from '../../../Classes/paginacao/Processo';
import { FIFO } from '../../../Classes/paginacao/FIFO';

@Component({
  selector: 'app-home-paginacao-exercicios',
  templateUrl: './home-paginacao-exercicios.component.html',
  styleUrls: ['./home-paginacao-exercicios.component.css']
})
export class HomePaginacaoExerciciosComponent implements OnInit {
  public getDadosProcesso: Array<Processo> = [];
  public getDadosPaginas: FIFO = new FIFO();
  public getTipoExercicio: Number = new Number;
  public getTipoAlgoritmo: Number = new Number;
  public getRecursoTecnico: Number = new Number;
  public getRespostaMemoriaLogica: Array<Processo> = [];
  public getBack: Number = new Number;
  public qtdPaginas = 0;

  title = 'OSlive-Ex-paginacao';

  ngOnInit(): void {
  }
  public setTipoAlgoritmo(event:number){
          this.getTipoAlgoritmo = event;
        } 
  public setRecursoTecnico(event:number){
          this.getRecursoTecnico = event;
        } 

  public setBack(event:number){
    this.getBack = event;
  } 

  public setTipoExercicio(event:number){
          this.getTipoExercicio = event;
          } 

  public setDadosProcesso(event:Array<Processo>){
        this.getDadosProcesso = event;
        this.qtdPaginas = 0;
          for(let i of this.getDadosProcesso){
            this.qtdPaginas+=i.pagina.length;
          }
        } 

  public setDadosMemoriaFisica(event:FIFO){
        this.getDadosPaginas = event;
        } 

public setRespostaMemoriaLogica(event:Array<Processo>){
          this.getRespostaMemoriaLogica = [];
          this.getRespostaMemoriaLogica = event;
        } 

}
