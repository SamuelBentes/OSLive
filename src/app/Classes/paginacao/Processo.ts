import { MemoriaFisica } from "./MemoriaFisica";
import { Pagina } from "./Pagina";

const A = ["00", "01", "10", "11"];
export class Processo{
    public nome: string;
    public pagina: Array<Pagina> = [];
    public cor: string ;
    public bit: boolean;
    public memoriaLogica: string;
      
      constructor(_nome: string, _pagina: number, _cor: string , _bit: boolean = false) {
        this.nome = _nome;
        this.cor = _cor;
        this.bit = _bit;
        this.memoriaLogica = "";

          for(var i:number = 0; i< _pagina ; i++){




            const pag = new Pagina(_nome);
            
            
           
            if(this.nome == "A"){
              pag.setMemoria = "000" + " "+ A[i];
            }
            if(this.nome == "B"){
              pag.setMemoria = "001"+ " " + A[i];
            } 
            if(this.nome == "C"){
              pag.setMemoria = "010"+ " " + A[i];
            } 
            if(this.nome == "D" ){
              pag.setMemoria   = "011"+ " " + A[i];
            }
            
            this.pagina.push(pag);
            
            console.log(this.pagina.toString());
            
          }



          
         
          
        }


        paginasExerciciosPaginacao(){
         this.pagina.length = 4;

        }

        toString() {
          return `\n Nome: ${this.nome} qtPaginas: ${this.pagina.length} Cor: ${this.cor} bit: ${this.bit}`;
        }


        
}
