export default function LevelSelect({ onSelect }) {
  const levels = [
    {
      id: 'counting',
      title: 'Counting',
      description: 'Count the dots!',
      icon: '🔴',
    },
    {
      id: 'splodge',
      title: 'Place Value',
      description: 'Splodges & dots!',
      icon: '🟣',
    },
    {
      id: 'shapes',
      title: 'Shapes',
      description: 'Name the shapes!',
      icon: '🔷',
    },
  ];

  return (
    <div className="level-select">
      <h1>Mathy</h1>
      <div className="level-cards">
        {levels.map((level) => (
          <div
            key={level.id}
            className="level-card"
            onClick={() => onSelect(level.id)}
          >
            <div className="icon">{level.icon}</div>
            <h2>{level.title}</h2>
            <p>{level.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
