import readlinesync = require("readline-sync");
import { colors } from "./src/util/Colors";
import { LivroFisico } from "./src/model/LivroFisico";
import { LivroDigital } from "./src/model/LivroDigital";
import { ProdutoController } from "./src/controller/ProdutoController";
import { Produto } from "./src/model/Produto";


// cores adicionadas 

export function main() {

    let produtos: ProdutoController = new ProdutoController();

    let nome, autor, link : string;
    let opcao, id, preco, tipo, estoque: number;
    const tiposLivros = ['Livro Físico', 'Livro Digital'];

    console.log("\nLivros Cadastrados no Sistema\n");
    let lf: LivroFisico = new LivroFisico(produtos.gerarId(), 'A Saga Crepúsculo', 49.90, 'Stephenie Meyer', 5);
    produtos.cadastrar(lf);
    let ld:LivroDigital = new LivroDigital(produtos.gerarId(), 'Lua Nova', 39.90, 'Stephenie Meyer', 'www.luanova.com');
    produtos.cadastrar(ld);
    produtos.listarTodos();


    while (true) {

        console.log(colors.fg.yellow,
            "****************************************************");
        console.log("             Twilight Bookstore                  ");
        console.log("\n*****************************************************\n");
        console.log("             1 - Cadastrar Livro                   ");
        console.log("             2 - Listar Todos os Livros            ");
        console.log("             3 - Buscar Livro por ID               ");
        console.log("             4 - Atualizar Livro                   ");
        console.log("             5 - Excluir Livro                     ");
        console.log("             6 - Sair                              ");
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
                
                console.log("Digite o Nome do Livro: ");
                nome = readlinesync.question("");

                console.log("Digite o Tipo de Livro: ");
                tipo = readlinesync.keyInSelect(tiposLivros, "", {cancel: false}) +1;
                
                console.log("Digite o preço do livro (R$): ");
                preco = readlinesync.questionFloat("");

                console.log("Digite o Autor do Livro: ");
                autor = readlinesync.question("");

                switch (tipo) {
                    case 1:
                        console.log("Digite o estoque disponível: ");
                        estoque = readlinesync.questionInt("");

                        const novoLivroFisico = new LivroFisico(produtos.gerarId(), nome, preco, autor,estoque);
                        
                        produtos.cadastrar(novoLivroFisico);
                        console.log("\nLivro Físico cadastrado com sucesso!");
                        break;
                    case 2:
                        console.log("Digite o link do PDF do livro: ");
                        link=readlinesync.question("");

                        const novoLivroDigital = new LivroDigital(produtos.gerarId(), nome, preco, autor, link);

                        produtos.cadastrar(novoLivroDigital);
                        console.log("\nLivro Digital cadastrado com sucesso!");
                        break;
                }

                keyPress()
                break;
            case 2:
                console.log(colors.fg.whitestrong,
                    "\nExibir todo o catálogo disponível\n", colors.reset);

                    produtos.listarTodos();
                
                keyPress()
                break;
            case 3:
                console.log(colors.fg.whitestrong,
                    "\nBuscar e exibir os dados de um Livro específico pelo código\n", colors.reset);

                    console.log("Digite o ID do livro: ");
                    id = readlinesync.questionInt("");
                    produtos.buscarPorId(id);
                
                keyPress()
                break;
            case 4:
                console.log("Digite o ID do Livro que será atualizado: ");
                id = readlinesync.questionInt("");

                let produtoAntigo = produtos.buscarNoArray(id);

                if (produtoAntigo !== null) {
        
                    console.log("Digite o Novo Nome do Livro: ");
                    nome = readlinesync.question("");
                    console.log("Digite o Novo Autor do Livro: ");
                    autor = readlinesync.question("");
                    console.log("Digite o Novo Preço do Livro (R$): ");
                    preco = readlinesync.questionFloat("");

                let novoLivro: Produto;

                if (produtoAntigo instanceof LivroFisico) {
                    console.log("Digite o Novo Estoque disponível: ");
                    estoque = readlinesync.questionInt("");
                    novoLivro = new LivroFisico(id, nome, preco, autor, estoque);
        
                } else if (produtoAntigo instanceof LivroDigital) {
                    console.log("Digite o Novo Link do PDF do livro: ");
                    link = readlinesync.question("");
                    novoLivro = new LivroDigital(id, nome, preco, autor, link);
                }

                produtos.atualizar(novoLivro!); 

                } else {
                    console.log(colors.fg.red, `\nO Livro com ID ${id} não foi encontrado!`, colors.reset);
                }

                keyPress();
                break;
            case 5:
                console.log(colors.fg.whitestrong,
                    "\nRemover um Livro do catálogo\n", colors.reset);

                console.log("Digite a ID do Livro: ");
                id = readlinesync.questionInt("");
                produtos.deletar(id);
                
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