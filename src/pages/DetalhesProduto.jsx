import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

import { Package, Pencil, ArrowLeft } from 'lucide-react'

import { supabase } from '../supabase'
import PaginaLayout from '../component/PaginaLayout'
import Botao from '../component/Botao'

import './DetalhesProduto.css'

function DetalhesProduto() {

    const { id } = useParams()
    const navegar = useNavigate()

    const [produto, setProduto] = useState(null)
    const [carregando, setCarregando] = useState(true)

    useEffect(() => {
        buscarProduto()
    }, [id])

    async function buscarProduto() {

        const { data, error } = await supabase
            .from('produtos')
            .select('*')
            .eq('id', id)
            .single()

        if (!error) {
            setProduto(data)
        }

        setCarregando(false)
    }

    function formatarPreco(preco) {
        return Number(preco).toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        })
    }

    return (

        <PaginaLayout>

            <div className="pagina-detalhes-produto">

                <div className="detalhes-topo">

                    <div>
                        <span>CATÁLOGO DA LOJA</span>
                        <h1>Detalhes do produto</h1>
                    </div>

                    <Botao
                        cor="cinza"
                        onClick={() => navegar('/produtos')}
                    >
                        <ArrowLeft size={17} />
                        Voltar
                    </Botao>

                </div>

                {carregando ? (

                    <p>Carregando informações...</p>

                ) : produto ? (

                    <div className="cartao-detalhes-produto">

                        <div className="detalhes-produto-capa">

                            <div className="detalhes-produto-icone">
                                <Package size={55} />
                            </div>

                            <span>PRODUTO CADASTRADO</span>

                            <h2>{produto.nome}</h2>

                            <span className="detalhes-categoria">
                                {produto.categoria}
                            </span>

                        </div>

                        <div className="detalhes-produto-informacoes">

                            <div className="informacao-item">
                                <span>Identificação</span>
                                <strong>#{produto.id}</strong>
                            </div>

                            <div className="informacao-item">
                                <span>Preço unitário</span>
                                <strong>{formatarPreco(produto.preco)}</strong>
                            </div>

                            <div className="informacao-item">
                                <span>Quantidade em estoque</span>
                                <strong>{produto.quantidade} unidades</strong>
                            </div>

                            <div className="informacao-descricao">
                                <span>Descrição</span>
                                <p>{produto.descricao}</p>
                            </div>

                            <div className="detalhes-botoes">

                                <Botao
                                    onClick={() => navegar(`/editar-produto/${produto.id}`)}
                                >
                                    <Pencil size={17} />
                                    Editar produto
                                </Botao>

                            </div>

                        </div>

                    </div>

                ) : (

                    <p>Produto não encontrado.</p>

                )}

            </div>

        </PaginaLayout>
    )
}

export default DetalhesProduto