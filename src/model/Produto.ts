export abstract class Produto {

    private _id: number;
    private _nome: string;
    private _preco: number;
    private _autor: string;

    constructor(id: number, nome: string, preco: number, autor: string) {
        this._id = id;
        this._nome = nome;
        this._preco = preco;
        this._autor = autor;
    }

    public get id() {
        return this._id;
    }

    public set id(id: number) {
        this._id = id;
    }

    public get nome() {
        return this._nome;
    }

    public set nome(nome: string) {
        this._nome = nome;
    }

    public get preco() {
        return this._preco;
    }

    public set preco(preco: number) {
        this._preco = preco;
    }

    public get autor() {
        return this._autor;
    }

    public set autor(autor: string) {
        this._autor = autor;
    }

    public calcularReajuste(percentual: number): void {
        this.preco += this.preco * (percentual/100);
    }

    public abstract visualizar(): void;

}