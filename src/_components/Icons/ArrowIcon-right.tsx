type IconProps = {
  size?: number;
  className?: string;
};

export const ArrowIcon = ({ size = 11, className = "" }: IconProps) => {
  return (
    <svg
      width={size}
      height={Math.round((size / 11) * 10)}
      viewBox="0 0 11 10"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M5.81535 10L4.71429 8.94845L8.01215 5.76804H0V4.23196H8.01215L4.71429 1.0567L5.81535 0L11 5L5.81535 10Z"
        fill="currentColor"
      />
    </svg>
  );
};
