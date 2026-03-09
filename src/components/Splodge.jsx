export default function Splodge({ color = '#c44dff' }) {
  return (
    <div className="splodge-container">
      <svg className="splodge-blob" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M60,10 C80,8 105,20 110,45 C115,70 105,95 85,108 C65,118 35,118 20,100 C5,82 2,60 10,40 C18,20 40,12 60,10Z"
          fill={color}
          opacity="0.25"
          stroke={color}
          strokeWidth="2"
        />
      </svg>
      <div className="splodge-dots">
        {Array.from({ length: 10 }, (_, i) => (
          <div
            key={i}
            className="dot-small"
            style={{ background: color }}
          />
        ))}
      </div>
    </div>
  );
}
