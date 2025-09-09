import Card from "./components/Card"
import Titulo from "./Titulo"
import CardBody  from "./components/CardBody"

function App() {
  return (
    <>
    <Titulo/>
    <Card body="hola mundo"/>
    <CardBody title={'Hola mundo'} text={' Estamos dentro de body'}/>
    </>
  )

}

export default App
