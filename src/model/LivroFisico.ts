import { Produto } from "./Produto";

export class LivroFisico extends Produto {

    private _estoque: number;

    constructor(id: number, nome: string, preco: number, autor: string, estoque: number) {
        super(id, nome, preco, autor);
        this._estoque = estoque;
    }

    public get estoque() {
        return this._estoque;
    }

    public set estoque(estoque: number) {
        this._estoque = estoque;
    }
    

    public visualizar(): void {
        
        console.log("\n*****************************************************");
        console.log("             DADOS DO LIVRO FÍSICO                     ");
        console.log("\n*****************************************************");
        console.log("ID do Produto: " + this.id);
        console.log("Título: " + this.nome);
        console.log("Preço: R$" + this.preco.toFixed(2));
        console.log("Autor: " + this.autor);
        console.log("Estoque Disponível: " + this.estoque + " unidade(s)");
        console.log("\n*****************************************************\n");
    }


}