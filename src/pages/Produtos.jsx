import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Eye, Pencil, Trash2, Package } from 'lucide-react'

import { supabase } from '../supabase'
import PaginaLayout from '../component/PaginaLayout'
import Botao from '../component/Botao'

import './Produtos.css'

function Produtos() {

    const [produtos, setProdutos] = useState([])
    const [carregando, setCarregando] = useState(true)
    const [mensagem, setMensagem] = useState('')

    useEffect(() => {
        buscarProdutos()
    }, [])

    async function buscarProdutos() {

        setCarregando(true)

        const { data, error } = await supabase
            .from('produtos')
            .select('*')
            .order('nome')

        if (error) {
            setMensagem('Erro ao carregar produtos: ' + error.message)
        } else {
            setProdutos(data)
            setMensagem('')
        }

        setCarregando(false)
    }

    async function excluirProduto(id) {

        const confirmar = window.confirm(
            'Deseja realmente excluir este produto?'
        )

        if (!confirmar) return

        const { error } = await supabase
            .from('produtos')
            .delete()
            .eq('id', id)

        if (error) {
            alert('Erro ao excluir produto: ' + error.message)
        } else {
            alert('Produto excluído com sucesso!')
            buscarProdutos()
        }
    }

    function formatarPreco(preco) {
        return Number(preco).toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        })
    }

    return (

        <PaginaLayout>

            <div className="pagina-produtos">

                <div className="produtos-topo">

                    <div>
                        <span className="produtos-subtitulo">
                            ESTOQUE DA LOJA
                        </span>

                        <h1>Produtos cadastrados</h1>

                        <p>Consulte e gerencie os materiais da sua loja.</p>
                    </div>

                    <Link to="/novo-produto">
                        <Botao>
                            <Plus size={18} />
                            Novo produto
                        </Botao>
                    </Link>

                </div>

                <div className="resumo-produtos">

                    <div>
                        <Package size={22} />
                        <span>{produtos.length} produtos encontrados</span>
                    </div>

                </div>

                {mensagem && (
                    <p className="mensagem-listagem-erro">{mensagem}</p>
                )}

                {carregando ? (

                    <p className="carregando-produtos">
                        Carregando produtos...
                    </p>

                ) : (

                    <div className="tabela-container">

                        <table className="tabela-produtos">

                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Produto</th>
                                    <th>Categoria</th>
                                    <th>Preço</th>
                                    <th>Estoque</th>
                                    <th>Ações</th>
                                </tr>
                            </thead>

                            <tbody>

                                {produtos.length === 0 ? (

                                    <tr>
                                        <td colSpan="6" className="sem-registros">
                                            Nenhum produto cadastrado.
                                        </td>
                                    </tr>

                                ) : (

                                    produtos.map((produto) => (

                                        <tr key={produto.id}>

                                            <td>#{produto.id}</td>

                                            <td>
                                                <div className="produto-nome">
                                                    <div className="produto-mini-icone">
                                                        <Package size={17} />
                                                    </div>

                                                    <strong>{produto.nome}</strong>
                                                </div>
                                            </td>

                                            <td>
                                                <span className="categoria-etiqueta">
                                                    {produto.categoria}
                                                </span>
                                            </td>

                                            <td className="preco-produto">
                                                {formatarPreco(produto.preco)}
                                            </td>

                                            <td>
                                                <span className={
                                                    Number(produto.quantidade) === 0
                                                        ? 'estoque-baixo'
                                                        : 'estoque-normal'
                                                }>
                                                    {produto.quantidade} un.
                                                </span>
                                            </td>

                                            <td>

                                                <div className="acoes-produto">

                                                    <Link
                                                        to={`/detalhes-produto/${produto.id}`}
                                                        className="acao ver"
                                                        title="Ver detalhes"
                                                    >
                                                        <Eye size={17} />
                                                    </Link>

                                                    <Link
                                                        to={`/editar-produto/${produto.id}`}
                                                        className="acao editar"
                                                        title="Editar produto"
                                                    >
                                                        <Pencil size={17} />
                                                    </Link>

                                                    <button
                                                        className="acao excluir"
                                                        title="Excluir produto"
                                                        onClick={() => excluirProduto(produto.id)}
                                                    >
                                                        <Trash2 size={17} />
                                                    </button>

                                                </div>

                                            </td>

                                        </tr>

                                    ))

                                )}

                            </tbody>

                        </table>

                    </div>

                )}

            </div>

        </PaginaLayout>
    )
}

export default Produtos