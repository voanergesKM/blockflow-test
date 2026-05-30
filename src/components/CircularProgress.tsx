type CircularProgressProps = {
  value: number;
  radius?: number;
  strokeWidth?: number;
  strokeColor?: string;
  trackColor?: string;
  textColor?: string;
  textSize?: string;
  className?: string;
};

export default function CircularProgress({
  value,
  radius = 110,
  strokeWidth = 10,
  strokeColor = "#1BB97C",
  trackColor = "#F1F0F6",
  textColor = "text-foreground-green-accent",
  textSize = "text-[56px]",
  className = "",
}: CircularProgressProps) {
  const normalizedRadius = radius - strokeWidth * 0.5;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (value / 100) * circumference;

  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg height={radius * 2} width={radius * 2} className="-rotate-90">
        <circle
          stroke={trackColor}
          fill="transparent"
          strokeWidth={strokeWidth}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />

        <circle
          stroke={strokeColor}
          fill="transparent"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={`${circumference} ${circumference}`}
          style={{
            strokeDashoffset,
            transition: "stroke-dashoffset 0.3s",
          }}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
      </svg>

      <span className={`absolute ${textSize} ${textColor} tabular-nums`}>
        {value}%
      </span>
    </div>
  );
}
