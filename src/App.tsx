import { useEffect, useState } from 'react';
import SiteShell from './components/SiteShell';
import {
  DEFAULT_PROGRESS,
  clearProgress,
  loadProgress,
  saveProgress,
} from './game/progress';

export default function App() {
  const [progress, setProgress] = useState(loadProgress);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  function resetArchive() {
    clearProgress();
    setProgress(DEFAULT_PROGRESS);
  }

  return (
    <SiteShell progress={progress} onReset={resetArchive}>
      <section className="connection-panel" aria-label="档案连接状态">
        <p>档案站正在连接</p>
      </section>
    </SiteShell>
  );
}
