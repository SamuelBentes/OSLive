import { Processo } from "../Classes/escalonamento/processo";




export namespace Utils2 {


      export function embaralhamentoFisherYates(array: Array<number>): Array<number> {
            for (var i = array.length - 1; i > 0; i--) {
                  const j = Math.floor(Math.random() * (i + 1));
                  [array[i], array[j]] = [array[j], array[i]];
            }
            return array;
      }

      export function gera_cor(coresJaUtilizadas: Array<Processo> = []): string {
            var coresDisponiveis: Array<string> = [
                  "#0048BA", // Azul Royal
                  "#B03060", // Vermelho Vinho
                  "#FF4500", // Laranja Vermelho
                  "#008B8B", // Azul Escuro Ciano
                  "#A52A2A", // Marrom
                  "#8B0000", // Vermelho Escuro
                  "#006400", // Verde Escuro
                  "#2F4F4F", // Cinza Ardósia Escuro
                  "#800080", // Púrpura
                  "#000080", // Azul Marinho
                  "#708090", // Cinza Ardósia
                  "#6B8E23", // Verde Oliva
                  "#556B2F", // Verde Oliva Escuro
                  "#FF8C00", // Laranja Escuro
                  "#9932CC", // Orquídea Escura
                  "#8B4513", // Sela Marrom
            ];

            for (var i = 0; i < coresJaUtilizadas.length; i++) {
                  var pos = coresDisponiveis.indexOf(coresJaUtilizadas[i].cor);
                  if (pos != -1) coresDisponiveis.splice(pos, 1);
            }

            return coresDisponiveis[Math.floor(Math.random() * coresDisponiveis.length)];
      }

      export function listaNum(num: number): Array<number> {
            var listNum: Array<number> = [];
            for (var i = 0; i < num; i++)listNum.push(i);
            return listNum;
      }

      export function validarPrio(lista: Array<Processo> = []): boolean {
            var cont = 0;
            for (var i = 0; i < lista.length; i++) {
                  if (lista[i].prioridade != null) {
                        cont++;
                  }
            }
            if (cont == lista.length) {
                  return true;
            }
            return false;
      }
}