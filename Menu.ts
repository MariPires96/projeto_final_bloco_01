import readlinesync = require("readline-sync");
import { colors } from "./src/util/Colors";
import { LivroFisico } from "./src/model/LivroFisico";
import { LivroDigital } from "./src/model/LivroDigital";


// cores adicionadas 

export function main() {
    let opcao: number;

    while (true) {

        const livroCrepusculo: LivroFisico = new LivroFisico(1, 'A Saga Crepúsculo', 49.90, 'Stephenie Meyer', 360, 30);
        livroCrepusculo.visualizar();

        const livroCrepusculoPDF: LivroDigital = new LivroDigital(2, 'A Saga Crepúsculo - PDF', 49.90, 'Stephenie Meyer', 'www.crepusculo-pdf.com');
        livroCrepusculoPDF.visualizar();

        console.log(colors.bg.black, colors.fg.yellow,
                    "***************************************************");
        console.log("                Twilight Bookstore                ");
        console.log
        console.log("\n*****************************************************\n");
        console.log("            1 - Cadastrar Livro                          ");
        console.log("            2 - Listar Todos os Livros               ");
        console.log("            3 - Buscar Livro por ID              ");
        console.log("            4 - Atualizar Livro             ");
        console.log("            5 - Excluir Livro                         ");
        console.log("            6 - Sair                                ");
        console.log("\n*****************************************************", colors.reset);

        console.log("Entre com a opção desejada: ");
        opcao = readlinesync.questionInt("");

        if (opcao == 6) {
            (console.log(colors.fg.greenstrong,
                "\nTwilight Bookstore - Sistema Encerrado!"));
            break;
        }

        switch (opcao) {

            case 1:
                console.log(colors.fg.whitestrong,
                    "\nAdicionar um novo Livro ao catálogo\n", colors.reset);
                
                keyPress()
                break;
            case 2:
                console.log(colors.fg.whitestrong,
                    "\nExibir todo o catálogo disponível\n", colors.reset);
                
                keyPress()
                break;
            case 3:
                console.log(colors.fg.whitestrong,
                    "\nBuscar e exibir os dados de um Livro específico pelo código\n", colors.reset);
                
                keyPress()
                break;
            case 4:
                console.log(colors.fg.whitestrong,
                    "\nModificar o nome, preço ou outros dados de um Livro existente\n", colors.reset);

                keyPress()
                break;
            case 5:
                console.log(colors.fg.whitestrong,
                    "\nRemover um Livro do catálogo\n", colors.reset);
                
                keyPress()
                break;
            default:
                console.log(colors.fg.whitestrong,
                    "\nOpção inválida! Digite um número de 1 a 6. ", colors.reset);
            
                keyPress()
                break;
        }
    }


}

function keyPress(): void {
    console.log(colors.reset, "");
    console.log("\nPressione ENTER para continuar...");
    readlinesync.prompt();
}

main();