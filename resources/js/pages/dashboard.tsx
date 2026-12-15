import { Head, Link } from '@inertiajs/react';
import { ArrowRight, Heart, Map, Sparkles } from 'lucide-react';
import { dashboard } from '@/routes';
import { index as favorites } from '@/routes/favorites';
import { index as pokemon } from '@/routes/pokemon';

export default function Dashboard() {
    const cards = [
        {
            title: 'Explore Pokédex',
            text: 'Browse the full Pokédex with pagination and save your favorites.',
            href: pokemon(),
            icon: Sparkles,
        },
        {
            title: 'Follow a generation',
            text: 'Read the evolution story from Kanto through Paldea.',
            href: '/chapters/1',
            icon: Map,
        },
        {
            title: 'Your favorites',
            text: 'Read, edit, and remove the personal collection you created.',
            href: favorites(),
            icon: Heart,
        },
    ];

    return (
        <>
            <Head title="Dashboard" />
            <div className="mx-auto max-w-6xl p-5 sm:p-8">
                <div className="rounded-[2rem] bg-[#1f5138] px-6 py-10 text-white sm:px-10">
                    <p className="text-sm tracking-[0.25em] text-[#b9d9c5] uppercase">
                        Your Pokédex journey
                    </p>
                    <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">
                        Where will you explore next?
                    </h1>
                    <p className="mt-4 max-w-2xl text-[#d8eadf]">
                        Discover the world, keep your favorite Pokémon, and add
                        notes that make your collection personal.
                    </p>
                </div>

                <div className="mt-8 grid gap-5 md:grid-cols-3">
                    {cards.map((card) => (
                        <Link
                            key={card.title}
                            href={card.href}
                            className="group rounded-3xl border bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                        >
                            <card.icon className="h-6 w-6 text-[#1f5138] dark:text-[#8ed2a9]" />
                            <h2 className="mt-8 text-xl font-semibold">
                                {card.title}
                            </h2>
                            <p className="mt-3 text-sm leading-6 text-muted-foreground">
                                {card.text}
                            </p>
                            <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium">
                                Continue
                                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                            </span>
                        </Link>
                    ))}
                </div>
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [{ title: 'Dashboard', href: dashboard() }],
};
