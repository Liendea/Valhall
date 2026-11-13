type IconProps = {
  size?: number;
  className?: string;
};

export const ArrowIcon_up = ({ size = 11, className = "" }: IconProps) => {
  return (
    <svg
      width={size}
      height={Math.round((size / 11) * 10)}
      viewBox="0 0 18 23"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M 16.064 10.176 L 10.208 4.672 L 10.208 22.112 L 7.616 22.112 L 7.616 4.672 L 1.76 10.176 L 1.6485e-7 8.288 L 8.928 -0.00000180088 L 17.856 8.288 L 16.064 10.176 Z"
        fill="currentColor"
      />
    </svg>
  );
};
