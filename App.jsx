import CartaoPerfil from "./componentes/CartaoPerfil";

function App() {
  return (
    <div style={{ 
      display: "flex", 
      justifyContent: "center", 
      flexWrap: "wrap",
      gap: "20px",
      padding: "20px"
    }}>
      
      <CartaoPerfil
        nome="Ana Silva"
        idade={28}
        profissao="Desenvolvedora Front-end"
        foto="https://i.pravatar.cc/150?img=5"
      />

      <CartaoPerfil
        nome="Carlos Souza"
        idade={35}
        profissao="Designer UX/UI"
        foto="https://i.pravatar.cc/150?img=12"
      />

      <CartaoPerfil
        nome="Mariana Lima"
        idade={22}
        profissao="Estudante de Engenharia"
        foto="https://i.pravatar.cc/150?img=8"
      />

    </div>
  );
}

export default App;