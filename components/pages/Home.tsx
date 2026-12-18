
import Link from "next/link";
import { Instrument_Serif, Hanken_Grotesk } from "next/font/google";

const display = Instrument_Serif({
    weight: "400",
    subsets: ["latin"],
});

const body = Hanken_Grotesk({
    subsets: ["latin"],
});

const stars = Array.from({ length: 90 }, (_, i) => ({
    x: ((i * 9301 + 49297) % 233280) / 233280 * 100,
    y: ((i * 7919 + 12347) % 233280) / 233280 * 100,
    r: 0.6 + ((i * 37) % 10) / 10,
    o: 0.25 + ((i * 53) % 60) / 100,
}));

const readouts = [
    { label: "Altitude", value: "420 km" },
    { label: "Velocity", value: "7.66 km/s" },
    { label: "Orbital period", value: "92 min" },
];

const modules = [
    {
        number: "01",
        title: "Explore the sky",
        text: "Discover planets, moon phases and astronomical events visible from your location.",
        href: "/astronomy",
    },
    {
        number: "02",
        title: "Track satellites",
        text: "Follow spacecraft in orbit and discover when they pass overhead.",
        href: "/satellites",
    },
    {
        number: "03",
        title: "Watch launches",
        text: "Explore upcoming rocket launches, launch vehicles and mission details.",
        href: "/rockets",
    },
];

export default function Home() {
    return (
        <main
            className={`${body.className} relative isolate min-h-screen overflow-hidden bg-[#060912] text-[#E6EAF2]`}
        >
            {/* Background */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10"
            >
                <svg
                    className="absolute inset-0 h-full w-full"
                    preserveAspectRatio="none"
                >
                    {stars.map((star, i) => (
                        <circle
                            key={i}
                            cx={`${star.x}%`}
                            cy={`${star.y}%`}
                            r={star.r}
                            fill="#E6EAF2"
                            opacity={star.o}
                        />
                    ))}
                </svg>

                <div className="absolute left-1/2 top-0 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-blue-600/[0.07] blur-[140px]" />

                <div className="absolute right-0 top-[20%] h-[400px] w-[400px] rounded-full bg-indigo-500/[0.08] blur-[130px]" />
            </div>

            {/* Hero */}
            <section className="mx-auto flex min-h-[calc(100svh-80px)] max-w-7xl items-center px-5 py-16 sm:px-8 lg:min-h-[calc(100svh-80px)] lg:px-10 lg:py-1">

                <div className="grid w-full items-center gap-10 lg:grid-cols-2 lg:gap-12 xl:gap-20">

                    {/* Left content */}
                    <div className="mx-auto w-full max-w-xl text-center lg:mx-0 lg:text-left">

                        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium tracking-wide text-slate-400 sm:text-sm">
                            <span className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-50" />
                                <span className="relative h-2 w-2 rounded-full bg-amber-400" />
                            </span>
                            YOUR UNIVERSE, EXPLAINED
                        </div>

                        <h1
                            className={`${display.className} text-5xl leading-[1.05] tracking-tight sm:text-6xl md:text-7xl xl:text-[76px]`}
                        >
                            Discover what lies
                            <span className="block text-[#79AFFF]">
                                beyond the sky.
                            </span>
                        </h1>

                        <p className="mx-auto mt-6 max-w-lg text-base leading-8 text-slate-400 sm:text-lg lg:mx-0">
                            Explore the universe around you. Track satellites,
                            discover celestial events, and follow upcoming rocket
                            launches — all in one intelligent space platform.
                        </p>

                        {/* Actions */}
                        <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">

                            <Link
                                href="/astronomy"
                                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#79AFFF] px-7 py-3.5 text-sm font-semibold text-[#060912] transition-all duration-300 hover:-translate-y-1 hover:bg-[#9BC3FF] hover:shadow-[0_8px_35px_rgba(110,168,255,0.25)]"
                            >
                                Explore the universe
                                <span aria-hidden="true">↗</span>
                            </Link>

                            <Link
                                href="/rockets"
                                className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.03] px-7 py-3.5 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-1 hover:border-white/30 hover:bg-white/[0.08]"
                            >
                                Upcoming launches
                            </Link>

                        </div>

                        <p className="mt-8 text-xs tracking-wide text-slate-500">
                            A new perspective on our universe.
                        </p>
                    </div>

                    {/* Right illustration */}
                    <div className="mx-auto w-full max-w-[500px]">

                        <div className="relative mx-auto aspect-square w-full">

                            {/* Glow */}
                            <div className="absolute inset-[15%] rounded-full bg-blue-500/10 blur-[90px]" />

                            <svg
                                viewBox="0 0 500 500"
                                role="img"
                                aria-label="Illustration of Earth with orbiting satellites"
                                className="relative z-10 h-full w-full overflow-visible"
                            >
                                <defs>
                                    <radialGradient id="earthGradient" cx="35%" cy="30%" r="75%">
                                        <stop offset="0%" stopColor="#7DB8FF" />
                                        <stop offset="45%" stopColor="#326BB9" />
                                        <stop offset="100%" stopColor="#09152F" />
                                    </radialGradient>

                                    <radialGradient id="earthGlow">
                                        <stop offset="0%" stopColor="#438BFF" stopOpacity=".25" />
                                        <stop offset="100%" stopColor="#438BFF" stopOpacity="0" />
                                    </radialGradient>
                                </defs>

                                {/* Outer glow */}
                                <circle cx="250" cy="250" r="180" fill="url(#earthGlow)" />

                                {/* Orbit paths */}
                                <circle
                                    cx="250"
                                    cy="250"
                                    r="175"
                                    fill="none"
                                    stroke="#79AFFF"
                                    strokeOpacity=".35"
                                    strokeDasharray="3 9"
                                />

                                <circle
                                    cx="250"
                                    cy="250"
                                    r="135"
                                    fill="none"
                                    stroke="#79AFFF"
                                    strokeOpacity=".17"
                                />

                                <ellipse
                                    cx="250"
                                    cy="250"
                                    rx="215"
                                    ry="95"
                                    fill="none"
                                    stroke="#A5B4FC"
                                    strokeOpacity=".15"
                                    transform="rotate(-30 250 250)"
                                />

                                {/* Earth */}
                                <circle
                                    cx="250"
                                    cy="250"
                                    r="87"
                                    fill="url(#earthGradient)"
                                />

                                {/* Earth details */}
                                <path
                                    d="M190 220 Q210 190 232 211 L251 200 L270 220 L253 245 L225 253 L211 278 L187 257 Z"
                                    fill="#80C4B1"
                                    opacity=".55"
                                />

                                <path
                                    d="M269 267 L294 251 L320 269 L305 292 L283 310 L265 292 Z"
                                    fill="#80C4B1"
                                    opacity=".4"
                                />

                                <circle
                                    cx="250"
                                    cy="250"
                                    r="87"
                                    fill="none"
                                    stroke="#A5CFFF"
                                    strokeOpacity=".5"
                                />

                                {/* Satellite orbit animation */}
                                <g
                                    className="animate-[spin_28s_linear_infinite] motion-reduce:animate-none"
                                    style={{ transformOrigin: "250px 250px" }}
                                >
                                    <circle cx="425" cy="250" r="6" fill="#FFB454" />
                                    <circle cx="425" cy="250" r="17" fill="#FFB454" fillOpacity=".15" />
                                </g>

                                <g
                                    className="animate-[spin_18s_linear_infinite_reverse] motion-reduce:animate-none"
                                    style={{ transformOrigin: "250px 250px" }}
                                >
                                    <circle cx="115" cy="250" r="5" fill="#79AFFF" />
                                    <circle cx="115" cy="250" r="13" fill="#79AFFF" fillOpacity=".15" />
                                </g>

                                {/* Stars */}
                                <g fill="#E6EAF2">
                                    <circle cx="115" cy="100" r="2" opacity=".7" />
                                    <circle cx="380" cy="115" r="2" opacity=".8" />
                                    <circle cx="400" cy="370" r="2" opacity=".6" />
                                    <circle cx="100" cy="360" r="1.5" opacity=".7" />
                                    <circle cx="250" cy="35" r="2" opacity=".5" />
                                </g>
                            </svg>

                            {/* Floating label */}
                            <div className="absolute left-0 top-[20%] rounded-xl border border-white/10 bg-[#10192B]/80 px-3 py-2 shadow-xl backdrop-blur-xl sm:left-2">
                                <p className="text-[10px] uppercase tracking-widest text-slate-500">
                                    Orbit status
                                </p>
                                <p className="mt-1 flex items-center gap-2 text-xs font-medium text-emerald-400">
                                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                                    Active orbit
                                </p>
                            </div>

                            <div className="absolute bottom-[19%] right-0 rounded-xl border border-white/10 bg-[#10192B]/80 px-3 py-2 shadow-xl backdrop-blur-xl sm:right-2">
                                <p className="text-[10px] uppercase tracking-widest text-slate-500">
                                    Object
                                </p>
                                <p className="mt-1 text-xs font-medium text-white">
                                    Low Earth Orbit
                                </p>
                            </div>
                        </div>

                        {/* Telemetry */}
                        <div className="relative z-20 -mt-2 rounded-2xl border border-white/10 bg-[#111827]/75 p-5 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-6">

                            <div className="mb-5 flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-semibold text-white">
                                        Orbital telemetry
                                    </p>
                                    <p className="mt-1 text-xs text-slate-500">
                                        Example · ISS-class orbit
                                    </p>
                                </div>

                                <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 text-[10px] font-medium text-emerald-400">
                                    LIVE DATA
                                </span>
                            </div>

                            <div className="grid grid-cols-3 divide-x divide-white/10">
                                {readouts.map((item) => (
                                    <div key={item.label} className="px-2 first:pl-0 last:pr-0 sm:px-4">
                                        <p className="text-[10px] text-slate-500 sm:text-xs">
                                            {item.label}
                                        </p>
                                        <p className="mt-2 text-sm font-semibold tabular-nums text-white sm:text-lg">
                                            {item.value}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* Feature section */}
            <section className="relative mx-auto max-w-7xl px-5 pb-20 sm:px-8 lg:px-12 lg:pb-28">

                <div className="border-t border-white/10 pt-12">

                    <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#79AFFF]">
                                Explore AstroMetric
                            </p>
                            <h2 className={`${display.className} mt-3 text-4xl sm:text-5xl`}>
                                Everything in orbit.
                            </h2>
                        </div>

                        <p className="max-w-sm text-sm leading-6 text-slate-500">
                            Your gateway to understanding the sky, space missions
                            and everything beyond.
                        </p>
                    </div>

                    <div className="grid gap-4 md:grid-cols-3">
                        {modules.map((item) => (
                            <Link
                                key={item.number}
                                href={item.href}
                                className="group rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#79AFFF]/30 hover:bg-white/[0.05] sm:p-7"
                            >
                                <div className="flex items-center justify-between">
                                    <span className="text-xs tracking-widest text-[#79AFFF]">
                                        {item.number}
                                    </span>
                                    <span className="text-lg text-slate-500 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#79AFFF]">
                                        ↗
                                    </span>
                                </div>

                                <h3 className="mt-8 text-lg font-semibold text-white">
                                    {item.title}
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-slate-400">
                                    {item.text}
                                </p>
                            </Link>
                        ))}
                    </div>

                </div>
            </section>

        </main>
    );
}