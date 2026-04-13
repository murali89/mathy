import { useState } from 'react';
import LevelSelect from './components/LevelSelect';
import CountingLevel from './levels/CountingLevel';
import SplodgeLevel from './levels/SplodgeLevel';
import ShapesLevel from './levels/ShapesLevel';

export default function App() {
  const [screen, setScreen] = useState('home');

  return (
    <div className="app">
      {screen === 'home' && <LevelSelect onSelect={setScreen} />}
      {screen === 'counting' && <CountingLevel onBack={() => setScreen('home')} />}
      {screen === 'splodge' && <SplodgeLevel onBack={() => setScreen('home')} />}
      {screen === 'shapes' && <ShapesLevel onBack={() => setScreen('home')} />}
    </div>
  );
}
