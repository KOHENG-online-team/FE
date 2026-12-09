interface LevelProgressBarProps {
  progress: number;
  className?: string;
}

function LevelProgressBar({ progress, className = "" }: LevelProgressBarProps) {
  return (
    <div className={`h-3 rounded-full bg-gray-20 overflow-hidden ${className}`}>
      <div
        className="h-full rounded-full bg-linear-to-r from-[#71c3f3] via-[#53a0ff] via-27% to-[#5627ff]"
        style={{ width: `${progress * 100}%` }}
      />
    </div>
  );
}

export default LevelProgressBar;
