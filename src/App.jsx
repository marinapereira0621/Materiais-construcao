import { useEffect, useState } from 'react'
import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from 'react-router-dom'
import { supabase } from './supabase'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Produtos from './pages/Produtos'
import NovoProduto from './pages/NovoProduto'
import EditarProduto from './pages/EditarProduto'
import DetalhesProduto from './pages/DetalhesProduto'
import RotaProtegida from './component/RotaProtegida'
import './App.css'
function App() {
    const [sessao, setSessao] = useState(null)
    const [carregando, setCarregando] = useState(true)
    useEffect(() => {
        async function verificarSessao() {
            const { data } = await supabase.auth.getSession()
            setSessao(data.session)
            setCarregando(false)
        }
        verificarSessao()
        const { data: listener } = supabase.auth.onAuthStateChange(
            (_evento, sessaoAtual) => {
                setSessao(sessaoAtual)
                setCarregando(false)
            }
        )
        return () => {
            listener.subscription.unsubscribe()
        }
    }, [])
    if (carregando) {
        return <p>Carregando sistema...</p>
    }
    return (
        <BrowserRouter>
            <Routes>
                <Route
                    path="/"
                    element={
                        sessao
                            ? <Navigate to="/dashboard" />
                            : <Login />
                    }
                />
                <Route
                    element={
                        <RotaProtegida
                            sessao={sessao}
                            carregando={carregando}
                        />
                    }
                >
                    <Route
                        path="/dashboard"
                        element={<Dashboard />}
                    />

                    <Route
                        path="/produtos"
                        element={<Produtos />}
                    />

                    <Route
                        path="/novo-produto"
                        element={<NovoProduto />}
                    />

                    <Route
                        path="/editar-produto/:id"
                        element={<EditarProduto />}
                    />

                    <Route
                        path="/detalhes-produto/:id"
                        element={<DetalhesProduto />}
                    />
                </Route>
                <Route
                    path="*"
                    element={
                        <Navigate to={sessao ? "/dashboard" : "/"} />
                    }
                />
            </Routes>
        </BrowserRouter>
    )
}
export default App
