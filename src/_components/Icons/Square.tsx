type IconProps = {
  size?: number;
  className?: string;
};

export const Square = ({ size = 11, className = "" }: IconProps) => {
  return (
    <svg
      width={size}
      height={Math.round((size / 11) * 10)}
      viewBox="0 0 14 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <rect
        xmlns="http://www.w3.org/2000/svg"
        width="14"
        height="14"
        fill="#DF8702"
      />
    </svg>
  );
};
