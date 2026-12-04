import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { PackagePlus } from 'lucide-react'

import { supabase } from '../supabase'
import PaginaLayout from '../component/PaginaLayout'
import CampoTexto from '../component/CampoTexto'
import Botao from '../component/Botao'

import './FormularioProduto.css'

function NovoProduto() {

    const navegar = useNavigate()

    const [nome, setNome] = useState('')
    const [descricao, setDescricao] = useState('')
    const [preco, setPreco] = useState('')
    const [quantidade, setQuantidade] = useState('')
    const [categoria, setCategoria] = useState('')

    const [mensagem, setMensagem] = useState('')
    const [erro, setErro] = useState(false)
    const [salvando, setSalvando] = useState(false)

    async function cadastrarProduto(e) {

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
            .insert([
                {
                    nome: nome.trim(),
                    descricao: descricao.trim(),
                    preco: Number(preco),
                    quantidade: Number(quantidade),
                    categoria: categoria.trim()
                }
            ])

        setSalvando(false)

        if (error) {

            setErro(true)
            setMensagem('Erro ao cadastrar produto: ' + error.message)

        } else {

            setErro(false)
            setMensagem('Produto cadastrado com sucesso!')

            setNome('')
            setDescricao('')
            setPreco('')
            setQuantidade('')
            setCategoria('')

            setTimeout(() => {
                navegar('/produtos')
            }, 1000)
        }
    }

    return (

        <PaginaLayout>

            <div className="pagina-formulario-produto">

                <div className="formulario-topo">

                    <div className="formulario-icone">
                        <PackagePlus size={27} />
                    </div>

                    <div>
                        <span>GESTÃO DE ESTOQUE</span>
                        <h1>Cadastrar produto</h1>
                        <p>Adicione um novo material ao catálogo da loja.</p>
                    </div>

                </div>

                <form
                    className="formulario-produto"
                    onSubmit={cadastrarProduto}
                >

                    <div className="titulo-secao-formulario">
                        Informações do produto
                    </div>

                    <CampoTexto
                        label="Nome do produto *"
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                        placeholder="Ex: Cimento CP II"
                        obrigatorio
                    />

                    <div className="campo-texto">
                        <label>Descrição *</label>

                        <textarea
                            value={descricao}
                            onChange={(e) => setDescricao(e.target.value)}
                            placeholder="Descreva as características do produto..."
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
                            placeholder="Ex: 35.90"
                            obrigatorio
                        />

                        <CampoTexto
                            label="Quantidade em estoque *"
                            tipo="number"
                            value={quantidade}
                            onChange={(e) => setQuantidade(e.target.value)}
                            placeholder="Ex: 100"
                            obrigatorio
                        />

                    </div>

                    <CampoTexto
                        label="Categoria *"
                        value={categoria}
                        onChange={(e) => setCategoria(e.target.value)}
                        placeholder="Ex: Cimento, Ferramentas, Tintas..."
                        obrigatorio
                    />

                    {mensagem && (

                        <div className={erro ? 'alerta-erro' : 'alerta-sucesso'}>
                            {mensagem}
                        </div>

                    )}

                    <div className="botoes-formulario-produto">

                        <Botao tipo="submit" disabled={salvando}>
                            {salvando ? 'Salvando...' : 'Cadastrar produto'}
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

export default NovoProduto