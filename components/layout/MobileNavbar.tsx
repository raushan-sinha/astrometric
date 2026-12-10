import { Moon } from "lucide-react";

export default function MobileNavbar() {
    return (
        <header className="sticky top-2 z-50 mx-auto w-[94%] md:hidden">
            <nav className="flex items-center justify-between rounded-lg border border-white/10 bg-black px-3 py-2">
                {/* Title */}
                <a href="/" className="text-lg font-bold tracking-tight text-white">
                    AstroMetric
                </a>

                {/* Moon + Login */}
                <div className="flex items-center gap-2">
                    <Moon className="h-4 w-4 text-yellow-300" />
                    <button className="rounded-md bg-red-600 px-3 py-1.5 text-xs font-semibold text-white active:bg-red-700">
                        Login
                    </button>
                </div>
            </nav>
        </header>
    );
}