import PokeballLogo from '@/components/pokedex/pokeball-logo';

export default function AppLogo() {
    return (
        <>
            <PokeballLogo className="size-8 shrink-0" aria-hidden="true" />
            <div className="ml-1 grid flex-1 text-left text-sm">
                <span className="mb-0.5 truncate text-base leading-tight font-extrabold tracking-tight">
                    Poké<span className="text-primary">dex</span>
                </span>
            </div>
        </>
    );
}
