export const Copy = ({
  height,
  width,
  viewBox,
  ...rest
}: React.SVGProps<SVGSVGElement>) => {
  return (
    <svg
      width={width || "46px"}
      height={height || "46px"}
      viewBox={viewBox || "0 0 1024 1024"}
      xmlns="http://www.w3.org/2000/svg"
      style={{ verticalAlign: "middle", fill: "none", overflow: "hidden" }}
      {...rest}
    >
      <path
        d="M810.667 170.667h-384V85.333h384c47.128 0 85.333 38.205 85.333 85.334V640h-85.333V170.667zM128 341.333C128 294.205 166.205 256 213.334 256H640c47.039 0 85.334 38.047 85.334 85.265v512.25c0 47.293-38.315 85.152-85.278 85.152H213.238c-47.253 0-85.238-38.33-85.238-85.334v-512z m512 0H213.334v512H640v-512z"
        fill="currentColor"
      />
    </svg>
  );
};
