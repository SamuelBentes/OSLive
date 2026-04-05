export class Pagina{
      public indiceMemoriaLogicaProc: number;
      public indiceMemoriaFisica: number;
      public nome: string;
      public cor: string;
      public timeStamp: number;
      public memoriaLogica: string;

        constructor(_nome: string, _cor:string = "#FFFFFF", 
                    _indiceMemoriaLogicaProc: number = 0, 
                    _indiceMemoriaFisica: number = -1,
                    _timeStamp: number = 0, _memoriaLogica: string = "" ) {
          this.nome = _nome;
          this.cor = _cor;
          this.indiceMemoriaLogicaProc = _indiceMemoriaLogicaProc;
          this.indiceMemoriaFisica = _indiceMemoriaFisica;
          this.timeStamp = _timeStamp;
          this.memoriaLogica = _memoriaLogica;
          }

          set setMemoria(_value: string) {
            this.memoriaLogica = _value;
          }
            // Getter
          get getMemoria():string {
            return this.memoriaLogica;
          }
          
          toString():string {
            return this.nome + this.indiceMemoriaLogicaProc + this.memoriaLogica;
          }
  }