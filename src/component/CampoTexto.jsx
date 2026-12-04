import './CampoTexto.css'

function CampoTexto({ label, tipo = 'text', value, onChange, obrigatorio = false, placeholder = '' }) {

    return (
        <div className="campo-texto">

            <label>{label}</label>

            <input
                type={tipo}
                value={value}
                onChange={onChange}
                required={obrigatorio}
                placeholder={placeholder}
            />

        </div>
    )
}

export default CampoTexto