// App.jsx
import { useEffect, useState } from 'react';
import './App.css';

const POKEMON_COUNT = 150;

const colors = {
  fire: '#FDDFDF',
  grass: '#DEFDE0',
  electric: '#FCF7DE',
  water: '#DEF3FD',
  ground: '#f4e7da',
  rock: '#d5d5d4',
  fairy: '#fceaff',
  poison: '#98d7a5',
  bug: '#f8d5a3',
  dragon: '#97b3e6',
  psychic: '#eaeda1',
  flying: '#F5F5F5',
  fighting: '#E6E0D4',
  normal: '#F5F5F5',
};

const main_types = Object.keys(colors);

function App() {
  const [pokemons, setPokemons] = useState([]);

  useEffect(() => {
    const fetchPokemons = async () => {
      const promises = [];

      for (let i = 1; i <= POKEMON_COUNT; i++) {
        const url = `https://pokeapi.co/api/v2/pokemon/${i}`;
        promises.push(fetch(url).then((res) => res.json()));
      }

      const results = await Promise.all(promises);

      const formatted = results.map((pokemon) => {
        const name = pokemon.name[0].toUpperCase() + pokemon.name.slice(1);
        const id = pokemon.id.toString().padStart(3, '0');
        const poke_types = pokemon.types.map((t) => t.type.name);
        const type = main_types.find((t) => poke_types.includes(t));
        const color = colors[type];

        return {
          id,
          name,
          type,
          color,
          image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png`,
        };
      });

      setPokemons(formatted);
    };

    fetchPokemons();
  }, []);

  return (
    <div>
      <h1>Pokedex</h1>
      <div className="poke-container">
        {pokemons.map((pokemon) => (
          <div
            key={pokemon.id}
            className="pokemon"
            style={{ backgroundColor: pokemon.color }}
          >
            <div className="img-container">
              <img src={pokemon.image} alt={pokemon.name} />
            </div>
            <div className="info">
              <span className="number">#{pokemon.id}</span>
              <h3 className="name">{pokemon.name}</h3>
              <small className="type">
                Type: <span>{pokemon.type}</span>
              </small>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
