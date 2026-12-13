export default function TerminalLoader() {
    return (
        <div className="flex flex-col items-center justify-center h-full w-full">
            <div
                className="relative"
            >
                <div
                    className="absolute -inset-8 bg-gradient-to-r from-emerald-500/20 via-blue-500/20 to-purple-500/20 rounded-full blur-xl"
                />
                <div
                    className="relative flex flex-col items-center gap-6"
                >
                    <div
                        className="relative w-12 h-12"
                    >
                        <div className="absolute inset-0 rounded-full border-4 border-white/[0.1] border-t-emerald-500/70" />
                        <div className="absolute inset-2 rounded-full border-2 border-white/[0.05] border-b-blue-500/50" />
                    </div>
                    <div
                        className="flex flex-col items-center gap-1"
                    >
                        <div className="text-white/90 font-medium">Initializing Terminal</div>
                        <div
                            className="flex items-center gap-1"
                        >
                            <div className="w-1 h-1 rounded-full bg-emerald-500/80" />
                            <div className="w-1 h-1 rounded-full bg-emerald-500/60" />
                            <div className="w-1 h-1 rounded-full bg-emerald-500/40" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
