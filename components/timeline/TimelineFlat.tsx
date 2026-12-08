import { tracks } from "@/data/portfolio";
import { clips, totalMonths } from "@/lib/timeline";

const percent = (months: number) => `${(months / totalMonths) * 100}%`;

export default function TimelineFlat({ month, onScrub }: { month: number; onScrub: (month: number) => void }) {
    return (
        <div className="absolute inset-0 flex flex-col justify-center gap-4 px-4">
            {tracks.map((track) => (
                <div key={track.id}>
                    <p className="mb-1 font-mono text-[11px] text-faint">{track.label}</p>
                    <div className="relative h-8 rounded bg-ink sm:h-10">
                        {clips
                            .filter((clip) => clip.role.track === track.id)
                            .map((clip) => {
                                const on = month >= clip.from && month < clip.to;
                                return (
                                    <button
                                        key={clip.role.id}
                                        type="button"
                                        tabIndex={-1}
                                        onClick={() => onScrub(clip.from)}
                                        className={`absolute inset-y-0 rounded border transition-colors ${on ? "border-accent bg-accent/30" : "border-line-strong bg-raised"}`}
                                        style={{ left: percent(clip.from), width: percent(clip.to - clip.from) }}
                                    />
                                );
                            })}
                    </div>
                </div>
            ))}
            {/* Playhead: a full-width layer moved with transform only. */}
            <div className="pointer-events-none absolute inset-x-4 inset-y-3">
                <div className="h-full w-full transition-transform duration-150 ease-linear" style={{ transform: `translateX(${percent(month + 0.5)})` }}>
                    <div className="h-full w-px bg-accent" />
                </div>
            </div>
        </div>
    );
}
