type Pokemon = { name: string; url: string };

export default function Index({
    pokemon,
    error,
}: {
    pokemon: Pokemon[];
    error: string | null;
}) {
    return (
        <div style={{ padding: 20 }}>
            <h1>Pokémon</h1>
            {error && <p>{error}</p>}
            <ul>
                {pokemon.map((p) => (
                    <li key={p.name}>{p.name}</li>
                ))}
            </ul>
        </div>
    );
}