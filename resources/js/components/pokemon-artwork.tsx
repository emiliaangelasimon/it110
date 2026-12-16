type Props = {
    id: number;
    name: string;
    className?: string;
    width: number;
    height: number;
    loading?: 'eager' | 'lazy';
};

export default function PokemonArtwork({
    id,
    name,
    className,
    width,
    height,
    loading = 'lazy',
}: Props) {
    return (
        <img
            src={`/sprites/${id}.png`}
            alt={name}
            width={width}
            height={height}
            loading={loading}
            decoding="async"
            className={`pokemon-artwork ${className ?? ''}`}
        />
    );
}
