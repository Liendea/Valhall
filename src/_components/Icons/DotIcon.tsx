type IconProps = {
  size?: number;
  className?: string;
  "aria-hidden"?: boolean;
};

// Enkel cirkel. Färgen ärvs via currentColor, så den styrs med `color` i CSS.
export const DotIcon = ({ size = 6, className = "", ...rest }: IconProps) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 10 10"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      focusable="false"
      aria-hidden
      {...rest}
    >
      <circle cx="5" cy="5" r="5" fill="currentColor" />
    </svg>
  );
};
