import { Link, useNavigate } from 'react-router-dom'
import {
    LayoutDashboard,
    Package,
    PlusCircle,
    LogOut,
    Store
} from 'lucide-react'

import { supabase } from '../supabase'
import './MenuLateral.css'

function MenuLateral() {

    const navegar = useNavigate()

    async function sair() {
        await supabase.auth.signOut()
        navegar('/')
    }

    return (
        <aside className="menu-lateral">

            <div className="menu-titulo">
                <span>MENU PRINCIPAL</span>
            </div>

            <Link to="/dashboard">
                <LayoutDashboard size={19} />
                Dashboard
            </Link>

            <Link to="/produtos">
                <Package size={19} />
                Produtos
            </Link>

            <Link to="/novo-produto">
                <PlusCircle size={19} />
                Novo produto
            </Link>

            <div className="menu-rodape">

                <div className="menu-loja">
                    <Store size={19} />

                    <div>
                        <strong>Constrular</strong>
                        <span>Gestão da loja</span>
                    </div>
                </div>

                <button onClick={sair}>
                    <LogOut size={19} />
                    Sair do sistema
                </button>

            </div>

        </aside>
    )
}

export default MenuLateral