# 📚 Twilight Bookstore: E-commerce CRUD POO

## 🎯 Objetivo Principal

Este projeto é um sistema de **Comércio Eletrônico de terminal** desenvolvido para demonstrar a aplicação prática de **Programação Orientada a Objetos (POO)** e a implementação completa das operações **CRUD (Create, Read, Update, Delete)** no gerenciamento de um catálogo de livros.

### 🛠️ Tecnologias Utilizadas

* **Linguagem:** TypeScript
* **Ambiente:** Node.js
* **Interação:** `readline-sync`

---

## 🔑 Estrutura e Conceitos POO

O código é dividido em camadas que demonstram os pilares de POO:

| Conceito | Classes/Interface | Finalidade |
| :--- | :--- | :--- |
| **Abstração & Herança** | `Produto` (Abstrata), `LivroFisico`, `LivroDigital` | Modelam o catálogo, definindo o que é comum e o que é específico a cada tipo de livro. |
| **Polimorfismo** | Método `visualizar()` | Permite que o mesmo comando de visualização exiba dados formatados de forma diferente para Livros Físicos e Digitais. |
| **Interface** | `ProdutoRepository` | Define o contrato de serviço (assinaturas dos métodos CRUD) que a Classe Controller deve seguir. |

---

## ⚙️ Funcionalidades CRUD

O **Menu Principal** oferece todas as funcionalidades necessárias para o gerenciamento do catálogo:

1.  **Cadastrar (C):** Adicionar novos livros à Collection.
2.  **Listar (R):** Mostrar todo o catálogo e buscar itens por ID.
3.  **Atualizar (U):** Modificar atributos (ex: preço ou estoque) de um livro existente.
4.  **Excluir (D):** Remover um item do catálogo permanentemente.

---

## ▶️ Como Executar

Use o `ts-node` no terminal para iniciar o sistema:

```bash
npx ts-node src/main.ts