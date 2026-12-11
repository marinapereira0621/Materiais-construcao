
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Hammer, LockKeyhole } from 'lucide-react'
import { supabase } from '../supabase'
import CampoTexto from '../component/CampoTexto'
import Botao from '../component/Botao'
import './Login.css'
import imagemLogin from '../imagens/sua-imagem.jpg'

function Login() {
    const navegar = useNavigate()

    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')
    const [mensagem, setMensagem] = useState('')
    const [carregando, setCarregando] = useState(false)

    async function entrar(e) {
        e.preventDefault()

        if (!email.trim() || !senha) {
            setMensagem('Preencha todos os campos!')
            return
        }

        setCarregando(true)
        setMensagem('')

        const { error } = await supabase.auth.signInWithPassword({
            email: email.trim(),
            password: senha
        })

        setCarregando(false)

        if (error) {
            setMensagem('E-mail ou senha incorretos!')
        } else {
            navegar('/dashboard')
        }
    }

    return (
        <div className="tela-login">

            <div
                className="login-decoracao"
                style={{
                    backgroundImage: `
                        linear-gradient(
                            rgba(20, 35, 50, 0.40),
                            rgba(20, 35, 50, 0.70)
                        ),
                        url(${imagemLogin})
                    `
                }}
            >
                <div className="decoracao-conteudo">

                    <div className="decoracao-logo">
                        <Hammer size={35} />
                    </div>

                    <h1>Constrular</h1>

                    <h2>
                        Construindo sonhos,
                        gerenciando resultados.
                    </h2>

                    <p>
                        Uma plataforma completa para organizar
                        produtos, estoque e informações da sua loja.
                    </p>

                    <div className="decoracao-selos">
                        <span>✦ Organização</span>
                        <span>✦ Praticidade</span>
                        <span>✦ Controle</span>
                    </div>

                </div>

                <div className="decoracao-circulo"></div>
            </div>

            <div className="login-lado-formulario">

                <form className="caixa-login" onSubmit={entrar}>

                    <div className="login-icone">
                        <LockKeyhole size={25} />
                    </div>

                    <h2>Bem-vindo de volta!</h2>

                    <p>
                        Entre com seus dados para acessar o sistema.
                    </p>

                    <CampoTexto
                        label="E-mail"
                        tipo="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="seuemail@email.com"
                    />

                    <CampoTexto
                        label="Senha"
                        tipo="password"
                        value={senha}
                        onChange={(e) => setSenha(e.target.value)}
                        placeholder="Digite sua senha"
                    />

                    {mensagem && (
                        <p className="login-erro">
                            {mensagem}
                        </p>
                    )}

                    <Botao tipo="submit" disabled={carregando}>
                        {carregando ? 'Entrando...' : 'Entrar no sistema'}
                    </Botao>

                    <span className="login-rodape">
                        Constrular • Sistema de Gestão
                    </span>

                </form>

            </div>

        </div>
    )
}

export default Login
