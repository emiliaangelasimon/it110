import PokemonArtwork from '@/components/pokemon-artwork';

export default function PokemonBackdrop() {
    return (
        <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
        >
            <PokemonArtwork
                id={133}
                name=""
                width={180}
                height={180}
                className="pokemon-float absolute top-[16%] right-[4%] hidden w-36 opacity-[0.17] sm:block"
            />
            <PokemonArtwork
                id={1}
                name=""
                width={200}
                height={200}
                className="pokemon-float absolute bottom-[8%] left-[-2.5rem] hidden w-40 opacity-[0.13] md:block"
            />
            <PokemonArtwork
                id={152}
                name=""
                width={140}
                height={140}
                className="pokemon-float absolute right-[28%] bottom-[3%] hidden w-28 opacity-[0.12] lg:block"
            />
        </div>
    );
}
