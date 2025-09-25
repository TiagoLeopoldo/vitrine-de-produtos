interface Produto {
  id: number
  nome: string,
  categoria: string,
  preco: number,
  precoPromocional: number | null,
  imagemUrl: string,
  emEstoque: boolean
};

const CardProduto = (props: Produto) => {
  const verificarEstoque: string = props.emEstoque ? 'card-produto' : 'card-produto esgotado'
  return (
    <div className={verificarEstoque}>
      <img src={props.imagemUrl} />
      <p className="categoria">{props.categoria}</p>
      <h2>{props.nome}</h2>
      {props.precoPromocional !== null ? (<><span className="selo-promocao">Promoção!</span>
        <span className="preco-antigo">R${props.preco}</span>
        <span className="preco-novo">R${props.precoPromocional}</span>
      </>) : <span className="preco-novo">R${props.preco}</span>}
      {!props.emEstoque ? <button className='disabled'>Produto Esgotado</button> : <button>Acicionar ao Carrinho</button>}

    </div>
  )
};

export default CardProduto