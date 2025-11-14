import { Produto } from "./Produto";

export class LivroDigital extends Produto {

    private _link: string;

    constructor(id: number, nome: string, preco: number, autor: string, link: string) {
        super(id, nome, preco, autor);
        this._link = link;
    }

    public get link() {
        return this._link;
    }

    public set link(link: string) {
        this._link = link;
    }

    public visualizar(): void {
        
        console.log("\n*****************************************************");
        console.log("             DADOS DO LIVRO DIGITAL                    ");
        console.log("\n*****************************************************");
        console.log("ID do Produto: " + this.id);
        console.log("Título: " + this.nome);
        console.log("Autor: " + this.autor);
        console.log("Preço: R$" + this.preco.toFixed(2));
        console.log("Link: " + this.link);
        console.log("\n*****************************************************\n");
    }


}