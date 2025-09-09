
function Titulo() {
    const name = "Titulo";

    if (name){
        return <p>hola {name} dentro del if</p>;
    }
    return <p>Hola {name}</p>;
    
}

export default Titulo
