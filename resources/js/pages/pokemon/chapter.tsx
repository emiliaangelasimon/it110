import { Link } from '@inertiajs/react';

type Pokemon = { id: number; name: string; image: string };

export default function Chapter({ generation, pokemon }: { generation: number; pokemon: Pokemon[] }) {
    return (
        <div style={{ padding: 20 }}>
            <h1>Generation {generation}</h1>

            <p>
                {generation > 1 && <Link href={`/chapters/${generation - 1}`}>Previous</Link>}{' '}
                {generation < 9 && <Link href={`/chapters/${generation + 1}`}>Next</Link>}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                {pokemon.map((p) => (
                    <div key={p.id} style={{ width: 120, textAlign: 'center' }}>
                        <img src={p.image} alt={p.name} width={96} height={96} loading="lazy" />
                        <div>{p.name}</div>
                    </div>
                ))}
            </div>
        </div>
    );
}