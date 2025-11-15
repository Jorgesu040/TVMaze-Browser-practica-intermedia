import '../styles/logo.css'

function Logo({text1, text2, colour1, colour2}){
    // Mini logo configurable para poder cambiar colores desde App sin duplicar estilos
    return (
        <div className='logo-background-color'>
            <span style={{ color: colour1 }}>{text1}</span>
            <span style={{ color: colour2 }}>{text2}</span>
        </div>
    )

}

export default Logo