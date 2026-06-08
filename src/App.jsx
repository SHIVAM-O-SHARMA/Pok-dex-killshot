import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [pokemonList, setPokemonList] = useState([]);
  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchPokemonList();
  }, []);

  const fetchPokemonList = async () => {
    try {
      const response = await fetch(
        "https://pokeapi.co/api/v2/pokemon?limit=20"
      );

      const data = await response.json();
      setPokemonList(data.results);
    } catch (err) {
      setError("Failed to load Pokémon.");
    } finally {
      setLoading(false);
    }
  };

  const fetchPokemonDetails = async (name) => {
    try {
      const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${name}`
      );

      const data = await response.json();
      setSelectedPokemon(data);
    } catch (err) {
      setError("Failed to load Pokémon details.");
    }
  };

  if (loading) {
    return <h2>Loading Pokémon...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  return (
    <div className="container">
      <h1 className="title">hello x</h1>

      <div className="pokemon-list">
        {pokemonList.map((pokemon) => (
          <button
            key={pokemon.name}
            className="pokemon-button"
            onClick={() => fetchPokemonDetails(pokemon.name)}
          >
            {pokemon.name}
          </button>
        ))}
      </div>

      {selectedPokemon && (
        <div className="details-card">
          <h2>
            #{selectedPokemon.id} {selectedPokemon.name}
          </h2>

          <img
            src={selectedPokemon.sprites.front_default}
            alt={selectedPokemon.name}
          />

          <h3>Types</h3>
          <ul>
            {selectedPokemon.types.map((type) => (
              <li key={type.type.name}>{type.type.name}</li>
            ))}
          </ul>

          <h3>Abilities</h3>
          <ul>
            {selectedPokemon.abilities.map((ability) => (
              <li key={ability.ability.name}>
                {ability.ability.name}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default App;


