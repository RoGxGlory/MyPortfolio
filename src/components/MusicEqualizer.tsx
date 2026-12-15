import { cn } from "@/lib/utils";

interface MusicEqualizerProps {
  active?: boolean;
  className?: string;
}

const bars = [38, 72, 100, 58, 82];

const MusicEqualizer = ({ active = true, className }: MusicEqualizerProps) => (
  <span
    className={cn("inline-flex h-4 items-end gap-[3px]", className)}
    aria-hidden="true"
  >
    {bars.map((height, index) => (
      <span
        key={index}
        className={cn("w-[3px] rounded-full bg-current", active && "eq-bar")}
        style={{ height: `${active ? height : Math.max(30, height * 0.6)}%` }}
      />
    ))}
  </span>
);

export default MusicEqualizer;
