type IconProps = {
  size?: number;
  className?: string;
};

export const ArrowIcon_down = ({ size = 11, className = "" }: IconProps) => {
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
        d="M 1.79196 11.936 L 7.64796 17.44 L 7.64796 -4.46206e-7 L 10.24 -3.32906e-7 L 10.24 17.44 L 16.096 11.936 L 17.856 13.824 L 8.92795 22.112 L -0.0000444733 13.824 L 1.79196 11.936 Z"
        fill="currentColor"
      />
    </svg>
  );
};
