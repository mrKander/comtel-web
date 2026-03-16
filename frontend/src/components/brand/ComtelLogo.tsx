type ComtelLogoProps = {
  className?: string;
  markOnly?: boolean;
  size?: number;
  textSize?: 'sm' | 'md' | 'lg';
  theme?: 'default' | 'light';
};

const palette = {
  blue: '#1F74C9',
  blueDark: '#15345F',
  orange: '#F15B2A',
  light: '#FFFFFF',
} as const;

const markCells = [
  { cx: 64, cy: 18, color: palette.blue },
  { cx: 40, cy: 42, color: palette.blue },
  { cx: 88, cy: 42, color: palette.orange },
  { cx: 16, cy: 66, color: palette.blue },
  { cx: 64, cy: 66, color: palette.orange },
  { cx: 112, cy: 66, color: palette.orange },
  { cx: 40, cy: 90, color: palette.blue },
  { cx: 88, cy: 90, color: palette.orange },
  { cx: 64, cy: 114, color: palette.blue },
] as const;

function ComtelMark({ size = 44 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 128 132"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <g>
        {markCells.map((cell, index) => (
          <rect
            key={`${cell.cx}-${cell.cy}-${index}`}
            x={cell.cx - 13}
            y={cell.cy - 13}
            width="26"
            height="26"
            rx="5.5"
            fill={cell.color}
            transform={`rotate(45 ${cell.cx} ${cell.cy})`}
          />
        ))}
      </g>
    </svg>
  );
}

export function ComtelLogo({
  className,
  markOnly = false,
  size = 44,
  textSize = 'md',
  theme = 'default',
}: ComtelLogoProps) {
  if (markOnly) {
    return <ComtelMark size={size} />;
  }

  return (
    <span className={className ? `comtel-logo ${className}` : 'comtel-logo'} aria-label="КОМТЕЛ">
      <ComtelMark size={size} />
      <span
        className={`comtel-logo__wordmark comtel-logo__wordmark--${textSize} comtel-logo__wordmark--${theme}`}
        style={{ color: theme === 'light' ? palette.light : palette.blueDark }}
      >
        КОМТЕЛ
      </span>
    </span>
  );
}
