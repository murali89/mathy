const SHAPE_PATHS = {
  Circle: (
    <circle cx="60" cy="60" r="50" />
  ),
  Square: (
    <rect x="15" y="15" width="90" height="90" />
  ),
  Triangle: (
    <polygon points="60,10 110,100 10,100" />
  ),
  Rectangle: (
    <rect x="10" y="25" width="100" height="70" />
  ),
  Pentagon: (
    <polygon points="60,10 110,42 95,100 25,100 10,42" />
  ),
  Hexagon: (
    <polygon points="90,10 115,60 90,110 30,110 5,60 30,10" />
  ),
  Oval: (
    <ellipse cx="60" cy="60" rx="55" ry="38" />
  ),
  Star: (
    <polygon points="60,5 72,42 112,42 80,65 90,105 60,80 30,105 40,65 8,42 48,42" />
  ),
};

export default function Shape({ shapeName, color = '#c44dff' }) {
  return (
    <svg
      className="shape-svg"
      viewBox="0 0 120 120"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g fill={color} stroke={color} strokeWidth="2" opacity="0.85">
        {SHAPE_PATHS[shapeName]}
      </g>
    </svg>
  );
}
