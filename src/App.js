import { useEffect,useState } from "react";
import './style.css'
function App() {
  const [user,setUser] = useState([]);
  const [mostrar, setMostrar] = useState(true);

  
  useEffect(()=>{

    function carregarApi(){
    let url ='https://jsonplaceholder.typicode.com/users'

     // vai pegar os dados da API
    fetch(url)
    .then((resposta)=> resposta.json())

    .then((dados)=>{
      console.log(dados)
      setUser(dados)
    })
    
    






}
carregarApi();



},[])

function esconder(){
  setMostrar(false)
}
function mostrarDados(){
  setMostrar(true)
}

    return (
    <div className="containe">
      <header className="cabecalho">
        <h1>Lista de Usuários</h1>
      </header>

      <div>
        <button onClick={mostrarDados}>Mostrar</button>
        <button onClick={esconder}>Esconder</button>
      </div>

      {mostrar && (
        <div>
          {user.map((item) => (
            <article key={item.id}>
              <h3>{item.name}</h3>
              <h4>{item.username}</h4>
              <p>Email: {item.email}</p>
              <p>Endereço: {item.address.street}</p>
              <p>Cidade: {item.address.city}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;