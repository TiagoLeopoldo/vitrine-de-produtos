import './App.css';
import { produtos } from './dados_produtos';
import CardProduto from './components/CardProduto';
import { useState } from 'react';

function App() {
  // filtro por categoria
  const [categoria, setCategoria] = useState<string>('Todos');
  //para ordenação
  const [ordem, setOrdem] = useState<string>('padrao');

  const mudarCategoria = (categoriaSelecionada: string) => {
    setCategoria(categoriaSelecionada);
  };

  const mudarOrdem = (ordemSelecionada: string) => {
    setOrdem(ordemSelecionada);
  };

  // aplica filtro de categoria
  const produtosFiltrados = categoria === 'Todos'
    ? produtos
    : produtos.filter((produto) => produto.categoria === categoria);

  // aplica ordenação
  if (ordem === 'menor') {
    produtosFiltrados.sort((a, b) => {
      const precoA = a.precoPromocional ?? a.preco;
      const precoB = b.precoPromocional ?? b.preco;
      return precoA - precoB;
    });
  } else if (ordem === 'maior') {
    produtosFiltrados.sort((a, b) => {
      const precoA = a.precoPromocional ?? a.preco;
      const precoB = b.precoPromocional ?? b.preco;
      return precoB - precoA;
    });
  }

  return (
    <main className="vitrine">
      <div className="filtros">
        <div>
          <label htmlFor="categoria-select">Filtro por categoria: </label>
          <select
            id="categoria-select"
            value={categoria}
            onChange={(e) => mudarCategoria(e.target.value)}
          >
            <option value="Todos">Todos</option>
            <option value="Notebooks">Notebooks</option>
            <option value="Smartphones">Smartphones</option>
            <option value="Acessórios">Acessórios</option>
          </select>
        </div>

        <div>
          <label htmlFor="ordem-select">Ordenar por preço: </label>
          <select
            id="ordem-select"
            value={ordem}
            onChange={(e) => mudarOrdem(e.target.value)}
          >
            <option value="padrao">Padrão</option>
            <option value="menor">Menor - Maior</option>
            <option value="maior">Maior - Menor</option>
          </select>
        </div>
      </div>

      {produtosFiltrados.map((produto) => (
        <CardProduto
          key={produto.id}
          id={produto.id}
          nome={produto.nome}
          categoria={produto.categoria}
          imagemUrl={produto.imagemUrl}
          preco={produto.preco}
          precoPromocional={produto.precoPromocional}
          emEstoque={produto.emEstoque}
        />
      ))}
    </main>
  );
}

export default App;
