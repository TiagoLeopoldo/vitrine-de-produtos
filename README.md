# 🛒 Catálogo de Produtos em React + TypeScript

Este projeto é uma vitrine simples de produtos desenvolvida em **React** com **TypeScript**, utilizando componentes reutilizáveis, estilização em CSS e renderização dinâmica de dados.

O objetivo é praticar conceitos fundamentais como **componentização**, **props**, **estado (useState)**, **renderização condicional**, **filtros dinâmicos** e **ordenação de preços**.

---

## 🚀 Tecnologias Utilizadas

* [React](https://react.dev/)
* [TypeScript](https://www.typescriptlang.org/)
* [Vite](https://vitejs.dev/)
* CSS (estilização básica já fornecida pela atividade)

---

## 📂 Estrutura do Projeto

```
src/
│── App.tsx              # Componente principal, responsável por filtros e ordenação
│── App.css              # Estilos globais da aplicação
│── main.tsx             # Ponto de entrada do React
│── dados_produtos.ts    # Lista de produtos com dados dinâmicos
│── components/
│    └── CardProduto.tsx # Componente de card individual de produto
```

---

## ⚙️ Funcionalidades

* ✅ **Listagem de produtos** em cards.
* ✅ **Filtro por categoria** através de um `<select>`.
* ✅ **Ordenação de preços** (menor → maior, maior → menor, padrão) através de um `<select>`.
* ✅ **Renderização condicional** para produtos em promoção (selo + preço antigo e novo).
* ✅ **Renderização condicional** para produtos fora de estoque (card esmaecido e botão desativado).
* ✅ **Componentização** com `CardProduto.tsx`, recebendo props tipadas via interface TypeScript.

---

## ▶️ Como Executar

1. Clone o repositório:

   ```bash
   git clone https://github.com/TiagoLeopoldo/vitrine-de-produtos.git
   ```

2. Acesse a pasta do projeto:

   ```bash
   cd vitrine-de-produtos
   ```

3. Instale as dependências:

   ```bash
   npm install
   ```

4. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

5. Acesse no navegador:

   ```
   http://localhost:5173/
   ```

---

## 🖼️ Demonstração dos Cards

* Produtos em promoção exibem **selo "Promoção"**, preço riscado e preço promocional.
* Produtos esgotados ficam com **opacidade reduzida** e botão desativado.
* Exemplo de card:

```
[Imagem do Produto]
Categoria: Smartphones
Nome: Smartphone Pro X
Preço: ~~R$3299~~ R$2999
Botão: "Adicionar ao Carrinho" ou "Produto Esgotado"
```

---

## 👨‍💻 Autor

Projeto desenvolvido como atividade prática para fixar conceitos de **React + TypeScript** orientado pela **Estartando Dev's**.

---

