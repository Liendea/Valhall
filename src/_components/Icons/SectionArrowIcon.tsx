type IconProps = {
  className?: string;
};

// Pil framför sektionsrubriker. Färgen ärvs via currentColor, så den styrs med `color` i CSS.
export const SectionArrowIcon = ({ className = "" }: IconProps) => (
  <svg
    viewBox="0 0 45 39"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
    focusable="false"
  >
    <path
      d="M22.08 33.664L32.576 22.464H0V15.68H32.576L22.08 4.48L26.56 0L44.224 19.072L26.56 38.208L22.08 33.664Z"
      fill="currentColor"
    />
  </svg>
);
