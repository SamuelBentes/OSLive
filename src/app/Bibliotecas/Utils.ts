import { Processo } from "../Classes/paginacao/Processo";
import { QUANT_MIN_PAG_POR_PROC, QUANT_MAX_PAG_POR_PROC } from "./Constantes"

export namespace Utils {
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

      export function quantPaginas(listProc: Array<Processo>): number {
            var listNum = 0;
            for (let i of listProc) listNum += i.pagina.length;
            return listNum;
      }

      export function quantPaginasMenoresQueX(listProc: Array<Processo>, x: number): number {
            var listNum = 0;
            for (let i of listProc) if (i.pagina.length < x) listNum += 1;
            return listNum;
      }

      export function listaNumAleatoriosComQuantMinimaFinal(numPag: number = 1, PagVitima: boolean = false): Array<number> {
            var listNum: Array<number> = [];

            for (var i = 0; i < numPag; i++) {
                  var x = 0;
                  if (!PagVitima) x = (Number)(Math.round(Math.random() * QUANT_MIN_PAG_POR_PROC) + (QUANT_MAX_PAG_POR_PROC - QUANT_MIN_PAG_POR_PROC));
                  else x = (Number)(Math.round(Math.random() * (QUANT_MAX_PAG_POR_PROC - QUANT_MIN_PAG_POR_PROC)) + QUANT_MIN_PAG_POR_PROC);
                  listNum.push(x);
            }
            return listNum;
      }
}