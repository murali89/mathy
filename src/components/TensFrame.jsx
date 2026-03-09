export default function TensFrame({ filledCells }) {
  const cells = Array.from({ length: 10 }, (_, i) => ({
    index: i,
    dot: filledCells[i] || null,
  }));

  return (
    <div className="tens-frame">
      {cells.map((cell) => (
        <div
          key={cell.index}
          data-cell-index={cell.index}
          className={`tens-frame-cell${cell.dot ? ' filled' : ''}`}
        >
          {cell.dot && (
            <div
              className="dot"
              style={{ background: cell.dot.color, width: 50, height: 50, cursor: 'default' }}
            />
          )}
        </div>
      ))}
    </div>
  );
}
