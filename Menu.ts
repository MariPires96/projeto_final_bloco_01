import readlinesync = require("readline-sync");

export function main() {
    let opcao: number;

    while (true) {

        
        console.log("\n*****************************************************\n");
        console.log("                                                     ");
        console.log("                Twilight Bookstore                ");
        console.log("                                                     ");
        console.log("\n*****************************************************");
        console.log("                                                     ");
        console.log("            1 - Cadastrar Livro                          ");
        console.log("            2 - Listar Todos os Livros               ");
        console.log("            3 - Buscar Livro por ID              ");
        console.log("            4 - Atualizar Livro             ");
        console.log("            5 - Excluir Livro                         ");
        console.log("            6 - Sair                                ");
        console.log("\n*****************************************************");
        console.log("                                                     ");

        console.log("Entre com a opção desejada: ");
        opcao = readlinesync.questionInt("");

        if (opcao == 6) {
            (console.log("\nTwilight Bookstore - Sistema Encerrado!"));
            break;
        }

        switch (opcao) {

            case 1:
                console.log("\nAdicionar um novo Livro ao catálogo\n");

                break;
            case 2:
                console.log("\nExibir todo o catálogo disponível\n");

                break;
            case 3:
                console.log("\nBuscar e exibir os dados de um Livro específico pelo código\n");

                break;
            case 4:
                console.log("\nModificar o nome, preço ou outros dados de um Livro existente\n");

                break;
            case 5:
                console.log("\nRemover um Livro do catálogo\n");

                break;
            default:
                console.log("\nOpção inválida! Digite um número de 1 a 6. ");
        }
    }



}

main();