import { Hammer } from 'lucide-react'
import './Cabecalho.css'

function Cabecalho() {

    return (
        <header className="cabecalho">

            <div className="marca">

                <div className="marca-icone">
                    <Hammer size={23} />
                </div>

                <div>
                    <h2>Constrular</h2>
                    <span>Materiais de Construção</span>
                </div>

            </div>

            <div className="cabecalho-status">
                <span className="bolinha-online"></span>
                Sistema online
            </div>

        </header>
    )
}

export default Cabecalho