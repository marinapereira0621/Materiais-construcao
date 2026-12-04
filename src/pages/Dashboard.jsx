import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

import {
    Package,
    Boxes,
    CircleDollarSign,
    Plus,
    ArrowRight,
    Warehouse
} from 'lucide-react'

import { supabase } from '../supabase'
import PaginaLayout from '../component/PaginaLayout'

import './Dashboard.css'

function Dashboard() {

    const [totalProdutos, setTotalProdutos] = useState(0)
    const [totalEstoque, setTotalEstoque] = useState(0)
    const [valorEstoque, setValorEstoque] = useState(0)
    const [recentes, setRecentes] = useState([])

    useEffect(() => {
        buscarDados()
    }, [])

    async function buscarDados() {

        const { data, error } = await supabase
            .from('produtos')
            .select('*')
            .order('created_at', { ascending: false })

        if (!error) {

            setTotalProdutos(data.length)

            setTotalEstoque(
                data.reduce((total, item) => total + Number(item.quantidade), 0)
            )

            setValorEstoque(
                data.reduce(
                    (total, item) => total + Number(item.preco) * Number(item.quantidade),
                    0
                )
            )

            setRecentes(data.slice(0, 4))
        }
    }

    return (

        <PaginaLayout>

            <div className="dashboard">

                <div className="dashboard-boas-vindas">

                    <div>
                        <span className="dashboard-subtitulo">
                            VISÃO GERAL
                        </span>

                        <h1>Painel de controle</h1>

                        <p>
                            Acompanhe os produtos e o estoque da sua loja.
                        </p>
                    </div>

                    <Link to="/novo-produto" className="atalho-novo">
                        <Plus size={18} />
                        Novo produto
                    </Link>

                </div>

                <div className="cards-indicadores">

                    <div className="card-indicador">

                        <div className="indicador-icone verde-icone">
                            <Package size={24} />
                        </div>

                        <span>Total de produtos</span>

                        <h2>{totalProdutos}</h2>

                        <small>Produtos cadastrados</small>

                    </div>

                    <div className="card-indicador">

                        <div className="indicador-icone dourado-icone">
                            <Boxes size={24} />
                        </div>

                        <span>Itens em estoque</span>

                        <h2>{totalEstoque}</h2>

                        <small>Unidades disponíveis</small>

                    </div>

                    <div className="card-indicador">

                        <div className="indicador-icone azul-icone">
                            <CircleDollarSign size={24} />
                        </div>

                        <span>Valor em estoque</span>

                        <h2>
                            {valorEstoque.toLocaleString('pt-BR', {
                                style: 'currency',
                                currency: 'BRL'
                            })}
                        </h2>

                        <small>Valor total estimado</small>

                    </div>

                </div>

                <div className="dashboard-banner">

                    <div className="banner-texto">

                        <span>GESTÃO INTELIGENTE</span>

                        <h2>Seu estoque organizado em um só lugar.</h2>

                        <p>
                            Cadastre, consulte e atualize os materiais
                            da sua loja com facilidade.
                        </p>

                        <Link to="/produtos">
                            Acessar produtos
                            <ArrowRight size={17} />
                        </Link>

                    </div>

                    <div className="banner-icone">
                        <Warehouse size={100} strokeWidth={1.2} />
                    </div>

                </div>

                <div className="dashboard-recentes">

                    <div className="recentes-cabecalho">

                        <div>
                            <h2>Produtos recentes</h2>
                            <p>Últimos produtos cadastrados</p>
                        </div>

                        <Link to="/produtos">
                            Ver todos <ArrowRight size={15} />
                        </Link>

                    </div>

                    {recentes.length === 0 ? (

                        <p className="sem-produtos">
                            Nenhum produto cadastrado ainda.
                        </p>

                    ) : (

                        recentes.map((produto) => (

                            <div className="produto-recente" key={produto.id}>

                                <div className="recente-icone">
                                    <Package size={21} />
                                </div>

                                <div className="recente-info">
                                    <strong>{produto.nome}</strong>
                                    <span>{produto.categoria}</span>
                                </div>

                                <strong className="recente-preco">
                                    {Number(produto.preco).toLocaleString('pt-BR', {
                                        style: 'currency',
                                        currency: 'BRL'
                                    })}
                                </strong>

                            </div>

                        ))

                    )}

                </div>

            </div>

        </PaginaLayout>
    )
}

export default Dashboard