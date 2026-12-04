import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Pencil } from 'lucide-react'

import { supabase } from '../supabase'
import PaginaLayout from '../component/PaginaLayout'
import CampoTexto from '../component/CampoTexto'
import Botao from '../component/Botao'

import './FormularioProduto.css'

function EditarProduto() {

    const { id } = useParams()
    const navegar = useNavigate()

    const [nome, setNome] = useState('')
    const [descricao, setDescricao] = useState('')
    const [preco, setPreco] = useState('')
    const [quantidade, setQuantidade] = useState('')
    const [categoria, setCategoria] = useState('')

    const [mensagem, setMensagem] = useState('')
    const [erro, setErro] = useState(false)
    const [carregando, setCarregando] = useState(true)
    const [salvando, setSalvando] = useState(false)

    useEffect(() => {
        buscarProduto()
    }, [id])

    async function buscarProduto() {

        setCarregando(true)

        const { data, error } = await supabase
            .from('produtos')
            .select('*')
            .eq('id', id)
            .single()

        if (error) {

            setErro(true)
            setMensagem('Erro ao carregar produto: ' + error.message)

        } else {

            setNome(data.nome || '')
            setDescricao(data.descricao || '')
            setPreco(String(data.preco ?? ''))
            setQuantidade(String(data.quantidade ?? ''))
            setCategoria(data.categoria || '')

        }

        setCarregando(false)
    }

    async function atualizarProduto(e) {

        e.preventDefault()

        if (
            !nome.trim() ||
            !descricao.trim() ||
            preco === '' ||
            quantidade === '' ||
            !categoria.trim()
        ) {
            setErro(true)
            setMensagem('Preencha todos os campos obrigatórios!')
            return
        }

        if (!Number.isFinite(Number(preco)) || Number(preco) < 0) {
            setErro(true)
            setMensagem('Digite um preço válido!')
            return
        }

        if (
            !Number.isInteger(Number(quantidade)) ||
            Number(quantidade) < 0
        ) {
            setErro(true)
            setMensagem('Digite uma quantidade inteira válida!')
            return
        }

        setSalvando(true)
        setMensagem('')

        const { error } = await supabase
            .from('produtos')
            .update({
                nome: nome.trim(),
                descricao: descricao.trim(),
                preco: Number(preco),
                quantidade: Number(quantidade),
                categoria: categoria.trim()
            })
            .eq('id', id)

        setSalvando(false)

        if (error) {

            setErro(true)
            setMensagem('Erro ao atualizar produto: ' + error.message)

        } else {

            setErro(false)
            setMensagem('Produto atualizado com sucesso!')

            setTimeout(() => {
                navegar('/produtos')
            }, 1000)

        }
    }

    if (carregando) {
        return (
            <PaginaLayout>
                <p>Carregando informações do produto...</p>
            </PaginaLayout>
        )
    }

    return (

        <PaginaLayout>

            <div className="pagina-formulario-produto">

                <div className="formulario-topo">

                    <div className="formulario-icone dourado">
                        <Pencil size={25} />
                    </div>

                    <div>
                        <span>GESTÃO DE ESTOQUE</span>
                        <h1>Editar produto</h1>
                        <p>Atualize as informações do produto selecionado.</p>
                    </div>

                </div>

                <form
                    className="formulario-produto"
                    onSubmit={atualizarProduto}
                >

                    <div className="titulo-secao-formulario">
                        Informações do produto
                    </div>

                    <CampoTexto
                        label="Nome do produto *"
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                        obrigatorio
                    />

                    <div className="campo-texto">
                        <label>Descrição *</label>

                        <textarea
                            value={descricao}
                            onChange={(e) => setDescricao(e.target.value)}
                            rows="4"
                            required
                        />
                    </div>

                    <div className="formulario-duas-colunas">

                        <CampoTexto
                            label="Preço (R$) *"
                            tipo="number"
                            value={preco}
                            onChange={(e) => setPreco(e.target.value)}
                            obrigatorio
                        />

                        <CampoTexto
                            label="Quantidade em estoque *"
                            tipo="number"
                            value={quantidade}
                            onChange={(e) => setQuantidade(e.target.value)}
                            obrigatorio
                        />

                    </div>

                    <CampoTexto
                        label="Categoria *"
                        value={categoria}
                        onChange={(e) => setCategoria(e.target.value)}
                        obrigatorio
                    />

                    {mensagem && (
                        <div className={erro ? 'alerta-erro' : 'alerta-sucesso'}>
                            {mensagem}
                        </div>
                    )}

                    <div className="botoes-formulario-produto">

                        <Botao tipo="submit" disabled={salvando}>
                            {salvando ? 'Salvando...' : 'Salvar alterações'}
                        </Botao>

                        <Botao
                            cor="cinza"
                            onClick={() => navegar('/produtos')}
                        >
                            Voltar
                        </Botao>

                    </div>

                </form>

            </div>

        </PaginaLayout>
    )
}

export default EditarProduto