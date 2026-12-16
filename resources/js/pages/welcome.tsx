import { Head, Link, usePage } from '@inertiajs/react';
import { ArrowRight, BookOpen, Heart, Sparkles } from 'lucide-react';
import PokemonArtwork from '@/components/pokemon-artwork';
import AppLogoIcon from '@/components/app-logo-icon';
import { Button } from '@/components/ui/button';
import { dashboard, login } from '@/routes';
/* @chisel-registration */
import { register } from '@/routes';
/* @end-chisel-registration */
import { index as pokemon } from '@/routes/pokemon';

const generations = [
    {
        number: 1,
        region: 'Kanto',
        range: '001 — 151',
        partner: 'Bulbasaur',
        pokemonId: 1,
    },
    {
        number: 2,
        region: 'Johto',
        range: '152 — 251',
        partner: 'Chikorita',
        pokemonId: 152,
    },
    {
        number: 3,
        region: 'Hoenn',
        range: '252 — 386',
        partner: 'Torchic',
        pokemonId: 255,
    },
    {
        number: 4,
        region: 'Sinnoh',
        range: '387 — 493',
        partner: 'Turtwig',
        pokemonId: 387,
    },
];

const decorativePokemon = [
    {
        id: 25,
        position: 'top-[12%] right-[2%] w-16 sm:w-24 lg:w-48 rotate-6',
        delay: '-1s',
        mobile: true,
    },
    {
        id: 4,
        position: 'top-[30%] left-[1%] hidden w-20 md:block lg:w-36 -rotate-6',
        delay: '-2.5s',
        mobile: false,
    },
    {
        id: 7,
        position: 'top-[42%] right-[1%] hidden w-24 md:block lg:w-40 rotate-3',
        delay: '-4s',
        mobile: false,
    },
    {
        id: 1,
        position: 'top-[58%] left-[8%] hidden w-28 md:block lg:w-44 -rotate-3',
        delay: '-1.5s',
        mobile: false,
    },
    {
        id: 133,
        position: 'top-[72%] left-[2%] w-16 sm:w-24 lg:w-40 rotate-6',
        delay: '-3s',
        mobile: true,
    },
    {
        id: 39,
        position: 'top-[20%] left-[40%] hidden w-20 lg:block lg:w-32 -rotate-6',
        delay: '-5s',
        mobile: false,
    },
    {
        id: 143,
        position:
            'right-[22%] bottom-[5%] hidden w-32 md:block lg:w-52 rotate-3',
        delay: '-2s',
        mobile: false,
    },
    {
        id: 175,
        position: 'right-[4%] bottom-[12%] w-14 sm:w-20 lg:w-28 -rotate-3',
        delay: '-4.5s',
        mobile: true,
    },
];

export default function Welcome() {
    const { auth } = usePage().props;

    return (
        <>
            <Head title="Pokédex Journey" />
            <div className="relative isolate min-h-[100vh] overflow-hidden bg-[#3B4CCA] text-white">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
                >
                    <div className="absolute -top-40 -right-36 size-[34rem] rounded-full bg-[#EE1515]/30 blur-3xl" />
                    <div className="absolute right-[42%] bottom-[8%] size-[30rem] rounded-full bg-[#CC0000]/30 blur-3xl" />

                    {decorativePokemon.map((character) => (
                        <img
                            key={character.id}
                            src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${character.id}.png`}
                            alt=""
                            aria-hidden="true"
                            loading="lazy"
                            decoding="async"
                            className={`welcome-decoration-float absolute z-0 object-contain opacity-30 ${character.position} ${character.mobile ? '' : 'hidden md:block'}`}
                            style={{ animationDelay: character.delay }}
                        />
                    ))}

                    <div className="welcome-pokeball top-[22%] -left-8 size-16 rotate-12 opacity-70" />
                    <div className="welcome-pokeball top-[44%] right-[12%] size-12 -rotate-12 opacity-60" />
                    <div className="welcome-pokeball top-[61%] -right-7 size-20 rotate-6 opacity-65" />
                    <div className="welcome-pokeball bottom-[15%] left-[28%] size-14 -rotate-6 opacity-60" />
                    <div className="welcome-pokeball right-[38%] bottom-[5%] size-10 rotate-12 opacity-70" />

                    <span className="welcome-star absolute top-[18%] left-[28%] rotate-12 text-2xl text-[#FFDE00]">
                        ✦
                    </span>
                    <span className="welcome-star absolute top-[38%] right-[30%] -rotate-12 text-xl text-[#FFDE00]">
                        ✦
                    </span>
                    <span className="welcome-star absolute top-[68%] right-[12%] rotate-6 text-3xl text-[#FFDE00]">
                        ✦
                    </span>
                    <span className="welcome-star absolute bottom-[8%] left-[12%] -rotate-6 text-xl text-[#FFDE00]">
                        ✦
                    </span>
                </div>
                <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
                    <Link href="/" className="flex items-center gap-3">
                        <AppLogoIcon className="size-10" />
                        <span className="text-sm font-extrabold tracking-tight text-white sm:text-base">
                            Pokédex Journey
                        </span>
                    </Link>
                    <nav className="flex items-center gap-2 sm:gap-3">
                        <Link
                            href={pokemon()}
                            className="hidden rounded-full px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/15 sm:inline-flex"
                        >
                            Explore
                        </Link>
                        {auth.user ? (
                            <Button
                                asChild
                                className="rounded-full bg-[#EE1515] px-5 text-white shadow-[0_4px_12px_rgba(34,34,36,0.18)] transition hover:-translate-y-0.5 hover:bg-[#CC0000]"
                            >
                                <Link href={dashboard()}>My journey</Link>
                            </Button>
                        ) : (
                            <>
                                <Link
                                    href={login()}
                                    className="rounded-full px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/15"
                                >
                                    Log in
                                </Link>
                                {/* @chisel-registration */}
                                <Button
                                    asChild
                                    className="rounded-full bg-[#EE1515] px-5 text-white shadow-[0_4px_12px_rgba(34,34,36,0.18)] transition hover:-translate-y-0.5 hover:bg-[#CC0000]"
                                >
                                    <Link href={register()}>Get started</Link>
                                </Button>
                                {/* @end-chisel-registration */}
                            </>
                        )}
                    </nav>
                </header>

                <main className="relative z-10">
                    <section className="mx-auto grid max-w-7xl items-center gap-8 px-5 pt-8 pb-16 sm:px-8 sm:pb-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pt-14">
                        <div>
                            <p className="inline-flex items-center gap-2 rounded-full border-2 border-white bg-white px-4 py-2 text-xs font-bold tracking-[0.12em] text-[#222224] uppercase shadow-[0_4px_12px_rgba(34,34,36,0.14)]">
                                <Sparkles className="size-4" />
                                Your next adventure starts here
                            </p>
                            <h1 className="mt-7 max-w-2xl text-5xl leading-[1.04] font-black tracking-tight sm:text-6xl lg:text-7xl">
                                <span className="block text-white">
                                    Build your own
                                </span>
                                <span className="block text-[#FFDE00]">
                                    Pokémon journey.
                                </span>
                            </h1>
                            <p className="mt-6 max-w-xl text-base leading-8 text-white sm:text-lg">
                                Explore the Pokédex, travel through generations,
                                and keep a personal collection of the Pokémon
                                you love.
                            </p>
                            <div className="mt-8 flex flex-wrap gap-3">
                                <Button
                                    asChild
                                    size="lg"
                                    className="rounded-full bg-[#EE1515] px-6 text-white shadow-[0_6px_16px_rgba(34,34,36,0.2)] transition hover:-translate-y-0.5 hover:bg-[#CC0000]"
                                >
                                    <Link href={pokemon()}>
                                        Explore the Pokédex
                                        <ArrowRight className="size-4" />
                                    </Link>
                                </Button>
                                <Button
                                    asChild
                                    size="lg"
                                    className="rounded-full border-2 border-white bg-white px-6 text-[#222224] shadow-[0_4px_12px_rgba(34,34,36,0.14)] transition hover:-translate-y-0.5 hover:bg-white/90"
                                >
                                    <Link href="/chapters/1">
                                        <BookOpen className="size-4" />
                                        Browse chapters
                                    </Link>
                                </Button>
                            </div>
                            <div className="mt-10 flex items-center gap-3 text-sm text-white">
                                <div className="flex -space-x-2">
                                    {[1, 4, 7].map((id) => (
                                        <span
                                            key={id}
                                            className="flex size-9 items-center justify-center rounded-full border-2 border-white bg-white shadow-[0_3px_8px_rgba(34,34,36,0.15)]"
                                        >
                                            <PokemonArtwork
                                                id={id}
                                                name=""
                                                width={28}
                                                height={28}
                                                loading="eager"
                                                className="size-7 object-contain"
                                            />
                                        </span>
                                    ))}
                                </div>
                                <span>
                                    A collection made for every kind of Trainer.
                                </span>
                            </div>
                        </div>

                        <div className="relative mx-auto w-full max-w-lg">
                            <div className="absolute inset-8 rounded-full bg-[#FFDE00]/20 blur-3xl" />
                            <div className="relative overflow-hidden rounded-[2rem] border-4 border-white bg-[#EE1515] p-6 text-white shadow-[0_24px_60px_rgba(34,34,36,0.28)] sm:p-8">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-xs font-bold tracking-[0.18em] text-[#FFDE00] uppercase">
                                            Field guide 001
                                        </p>
                                        <h2 className="mt-2 text-xl font-bold">
                                            Meet your first partner
                                        </h2>
                                    </div>
                                    <span className="rounded-full border border-white bg-white px-3 py-1 text-xs font-semibold text-[#222224] shadow-[0_2px_6px_rgba(34,34,36,0.12)]">
                                        Kanto
                                    </span>
                                </div>
                                <div className="mt-3 rounded-2xl border-2 border-white bg-white">
                                    <PokemonArtwork
                                        id={25}
                                        name="Pikachu"
                                        width={475}
                                        height={475}
                                        loading="eager"
                                        className="mx-auto h-72 w-full object-contain sm:h-80"
                                    />
                                </div>
                                <div className="mt-5 flex items-center justify-between">
                                    <div>
                                        <p className="text-2xl font-black">
                                            Pikachu
                                        </p>
                                        <p className="mt-1 text-sm text-white">
                                            The Electric Mouse Pokémon
                                        </p>
                                    </div>
                                    <div className="flex size-11 items-center justify-center rounded-full border-2 border-white bg-white shadow-[0_3px_8px_rgba(34,34,36,0.16)]">
                                        <Heart className="size-5 fill-[#EE1515] text-[#EE1515]" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="border-y-2 border-white bg-white text-[#222224] shadow-[0_12px_30px_rgba(34,34,36,0.12)]">
                        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
                            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                                <div>
                                    <p className="text-xs font-bold tracking-[0.18em] text-[#CC0000] uppercase">
                                        Start exploring
                                    </p>
                                    <h2 className="mt-3 text-3xl font-black tracking-tight">
                                        Discover the generations
                                    </h2>
                                </div>
                                <Link
                                    href={pokemon()}
                                    className="inline-flex items-center gap-2 text-sm font-bold text-[#3B4CCA] transition hover:text-[#CC0000]"
                                >
                                    View all Pokémon
                                    <ArrowRight className="size-4" />
                                </Link>
                            </div>
                            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                                {generations.map((generation) => (
                                    <Link
                                        key={generation.number}
                                        href={`/chapters/${generation.number}`}
                                        className="group relative min-h-44 overflow-hidden rounded-2xl border-2 border-[#3B4CCA] bg-white p-5 text-[#222224] shadow-[0_5px_16px_rgba(34,34,36,0.12)] transition hover:-translate-y-1 hover:border-[#EE1515] hover:shadow-[0_10px_24px_rgba(34,34,36,0.18)]"
                                    >
                                        <div className="flex items-center justify-between">
                                            <span className="flex size-10 items-center justify-center rounded-xl border-2 border-white bg-[#3B4CCA] font-black text-white shadow-[0_2px_6px_rgba(34,34,36,0.12)]">
                                                {String(
                                                    generation.number,
                                                ).padStart(2, '0')}
                                            </span>
                                            <ArrowRight className="size-4 text-[#3B4CCA] transition group-hover:translate-x-1 group-hover:text-[#EE1515]" />
                                        </div>
                                        <h3 className="relative z-10 mt-4 text-lg font-bold">
                                            {generation.region}
                                        </h3>
                                        <p className="relative z-10 mt-1 text-xs font-semibold tracking-wider text-[#222224]">
                                            #{generation.range}
                                        </p>
                                        <p className="relative z-10 mt-3 text-[10px] font-bold tracking-[0.14em] text-[#CC0000] uppercase">
                                            {generation.partner}
                                        </p>
                                        <PokemonArtwork
                                            id={generation.pokemonId}
                                            name={generation.partner}
                                            width={96}
                                            height={96}
                                            className="absolute right-2 bottom-1 w-20 opacity-90 transition duration-300 group-hover:scale-110 group-hover:rotate-3"
                                        />
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </section>
                </main>
                <footer className="relative z-10 mx-auto flex max-w-7xl flex-col gap-3 px-5 py-7 text-xs text-white sm:flex-row sm:items-center sm:justify-between sm:px-8">
                    <span>Pokédex Journey</span>
                    <span>Made for curious Trainers.</span>
                </footer>
            </div>
        </>
    );
}
