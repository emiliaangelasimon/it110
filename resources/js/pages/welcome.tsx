import { Head, Link, usePage } from '@inertiajs/react';
import { ArrowRight, Database, Heart, Sparkles } from 'lucide-react';
import { dashboard, login } from '@/routes';
import { register } from '@/routes';
import { index as pokemon } from '@/routes/pokemon';

export default function Welcome() {
    const { auth } = usePage().props;

    return (
        <>
            <Head title="Evolution of a World" />
            <div className="min-h-screen bg-[#f7f8f2] text-[#17211b] dark:bg-[#0b100d] dark:text-[#eef7ef]">
                <header className="sticky top-0 z-50 border-b border-[#1f5138]/10 bg-[#f7f8f2]/90 backdrop-blur dark:border-white/10 dark:bg-[#0b100d]/90">
                    <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
                        <Link href="/" className="font-semibold tracking-tight">
                            Pokédex Journey
                        </Link>
                        <div className="flex items-center gap-3">
                            {auth.user ? (
                                <Link
                                    href={dashboard()}
                                    className="rounded-full bg-[#1f5138] px-4 py-2 text-sm font-medium text-white"
                                >
                                    Dashboard
                                </Link>
                            ) : (
                                <>
                                    <Link
                                        href={login()}
                                        className="text-sm font-medium"
                                    >
                                        Log in
                                    </Link>
                                    <Link
                                        href={register()}
                                        className="rounded-full bg-[#1f5138] px-4 py-2 text-sm font-medium text-white"
                                    >
                                        Start journey
                                    </Link>
                                </>
                            )}
                        </div>
                    </nav>
                </header>

                <main>
                    <section className="mx-auto grid min-h-[72vh] max-w-6xl items-center gap-10 px-5 py-16 lg:grid-cols-[1.1fr_.9fr]">
                        <div>
                            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#1f5138]/20 px-3 py-1 text-sm text-[#1f5138] dark:text-[#8ed2a9]">
                                <Sparkles className="h-4 w-4" />
                                A story told through 1,025 Pokémon
                            </div>
                            <h1 className="max-w-3xl text-5xl leading-[1.05] font-semibold tracking-tight sm:text-6xl">
                                Evolution of a world, one generation at a time.
                            </h1>
                            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#526158] dark:text-[#a9b6ad]">
                                Travel from Kanto to Paldea, discover how the
                                Pokémon world grew, and keep a personal
                                collection of the creatures that shaped your
                                journey.
                            </p>
                            <div className="mt-8 flex flex-wrap gap-3">
                                <Link
                                    href={auth.user ? pokemon() : register()}
                                    className="inline-flex items-center gap-2 rounded-full bg-[#1f5138] px-5 py-3 font-medium text-white"
                                >
                                    Explore the Pokédex
                                    <ArrowRight className="h-4 w-4" />
                                </Link>
                                <a
                                    href="#story"
                                    className="rounded-full border border-[#1f5138]/30 px-5 py-3 font-medium"
                                >
                                    Read the story
                                </a>
                            </div>
                        </div>
                        <div className="relative mx-auto aspect-square w-full max-w-md rounded-[2.5rem] bg-[#dce9d7] p-8 dark:bg-[#18251d]">
                            <div className="absolute inset-8 rounded-full border border-[#1f5138]/20" />
                            <div className="absolute inset-16 rounded-full border border-[#1f5138]/20" />
                            <img
                                src="/sprites/25.png"
                                alt="Pikachu"
                                className="relative h-full w-full object-contain drop-shadow-2xl"
                            />
                        </div>
                    </section>

                    <section
                        id="story"
                        className="bg-[#e6efe2] py-20 dark:bg-[#111d15]"
                    >
                        <div className="mx-auto max-w-6xl px-5">
                            <p className="text-sm font-semibold tracking-[0.25em] text-[#1f5138] uppercase dark:text-[#8ed2a9]">
                                The story
                            </p>
                            <h2 className="mt-3 max-w-2xl text-4xl font-semibold tracking-tight">
                                Three chapters of discovery
                            </h2>
                            <div className="mt-12 grid gap-5 md:grid-cols-3">
                                {[
                                    {
                                        number: '01',
                                        title: 'The beginning',
                                        text: 'Start with Kanto and the original 151 Pokémon. Learn the foundation of a world built around discovery.',
                                        icon: Sparkles,
                                    },
                                    {
                                        number: '02',
                                        title: 'A world expands',
                                        text: 'Move through eight generations and watch regions, habitats, and creature designs grow in scale.',
                                        icon: Database,
                                    },
                                    {
                                        number: '03',
                                        title: 'Make it yours',
                                        text: 'Save favorites, add personal notes, and build a collection that reflects the Pokémon that matter to you.',
                                        icon: Heart,
                                    },
                                ].map((chapter) => (
                                    <article
                                        key={chapter.number}
                                        className="rounded-3xl border border-[#1f5138]/10 bg-[#f7f8f2] p-6 shadow-sm dark:border-white/10 dark:bg-[#0b100d]"
                                    >
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm text-[#1f5138] dark:text-[#8ed2a9]">
                                                {chapter.number}
                                            </span>
                                            <chapter.icon className="h-5 w-5 text-[#1f5138] dark:text-[#8ed2a9]" />
                                        </div>
                                        <h3 className="mt-10 text-xl font-semibold">
                                            {chapter.title}
                                        </h3>
                                        <p className="mt-3 leading-7 text-[#526158] dark:text-[#a9b6ad]">
                                            {chapter.text}
                                        </p>
                                    </article>
                                ))}
                            </div>
                        </div>
                    </section>

                    <section className="mx-auto max-w-6xl px-5 py-20">
                        <div className="rounded-[2.5rem] bg-[#1f5138] px-6 py-12 text-white sm:px-12">
                            <h2 className="text-3xl font-semibold">
                                Your journey starts with one Pokémon.
                            </h2>
                            <p className="mt-4 max-w-2xl text-[#d8eadf]">
                                Register, verify your email, and keep your
                                favorites connected to your account across
                                devices.
                            </p>
                            <Link
                                href={auth.user ? pokemon() : register()}
                                className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-medium text-[#1f5138]"
                            >
                                Begin exploring
                                <ArrowRight className="h-4 w-4" />
                            </Link>
                        </div>
                    </section>
                </main>
            </div>
        </>
    );
}
