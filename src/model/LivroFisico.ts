import { Produto } from "./Produto";

export class LivroFisico extends Produto {

    private _numeroDePaginas: number;
    private _estoque: number;

    constructor(id: number, nome: string, preco: number, autor: string, numeroDePaginas: number, estoque: number) {
        super(id, nome, preco, autor);
        this._numeroDePaginas = numeroDePaginas;
        this._estoque = estoque;
    }

    public get numeroDePaginas() {
        return this._numeroDePaginas;
    }

    public set numeroDePaginas(numeroDePaginas: number) {
        this._numeroDePaginas = numeroDePaginas;
    }

    public get estoque() {
        return this._estoque;
    }

    public set estoque(estoque: number) {
        this._estoque = estoque;
    }
    

    public visualizar(): void {
        
        console.log("\n*****************************************************");
        console.log("             DADOS DO LIVRO FÍSICO");
        console.log("\n*****************************************************");
        console.log("ID do Produto: " + this.id);
        console.log("Título: " + this.nome);
        console.log("Preço: R$" + this.preco.toFixed(2));
        console.log("Número de Páginas: " + this.numeroDePaginas);
        console.log("Autor: " + this.autor);
        console.log("Estoque Disponível: " + this.estoque + "unidade(s)");
        console.log("\n*****************************************************\n");
    }


}