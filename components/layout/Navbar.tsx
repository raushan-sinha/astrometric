import { Moon } from "lucide-react";
import { LucideIcon } from "lucide-react/types";

interface NavbarProps {
    title: string,
    icon: LucideIcon
}

const NavbarData: NavbarProps = {
    title: "AstroMetric",
    icon: Moon
}

export default function Navbar() {
    const { title, icon: Icon } = NavbarData;

    return (
        <header className="sticky top-4 z-50 mx-auto hidden w-[90%] md:block">
            <nav className="flex items-center justify-between rounded-xl border border-white/10 bg-black px-5 py-2.5 shadow-md">
                {/* Title */}
                <a href="/" className="text-2xl font-medium tracking-tight text-white lg:text-2xl font-mono cursor-pointer">
                    {title}
                </a>

                {/* Moon + Login */}
                <div className="flex items-center gap-3">
                    <Icon className="h-5 w-5 text-yellow-300 cursor-pointer" />
                    <button className="rounded-lg bg-red-600 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-red-700 cursor-pointer">
                        Login
                    </button>
                </div>
            </nav>
        </header>
    );
}