import AppLogoIcon from '@/components/app-logo-icon';

export default function AppLogo() {
    return (
        <>
            <div className="flex aspect-square size-9 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/10">
                <AppLogoIcon className="size-7" />
            </div>
            <div className="ml-1 grid flex-1 text-left">
                <span className="truncate text-sm font-bold tracking-tight text-sidebar-foreground">
                    Pokédex Journey
                </span>
                <span className="text-[10px] font-medium tracking-[0.18em] text-sidebar-foreground/55 uppercase">
                    Trainer archive
                </span>
            </div>
        </>
    );
}
