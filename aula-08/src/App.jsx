import Card from './components/Card';
import fotoPikachu from './assets/pikachu.jpg'
import fotoCharmander from './assets/charmander.jpg'
import fotoBulbasaur from './assets/bulbasaur.png'

function App() {

    const pokemons = [
        {
            id:1,
            nome: "Pikachu",
            tipo: "Elétrico",
            imagem: fotoPikachu
        },
        {
            id:2,
            nome: "Charmander",
            tipo: "Fogo",
            imagem: fotoCharmander
        },
        {
            id:3,
            nome: "Bulbasaur",
            tipo: "Grama",
            imagem: fotoBulbasaur
        },
    ]

    return (
        <>
            {pokemons.map((pokemon) => (
                <Card
                    key={pokemon.id}
                    nome={pokemon.nome}
                    tipo={pokemon.tipo}
                    imagem={pokemon.imagem}
                />
            ))}
        </>
    )
}

export default App
