import { useEffect, useState } from 'react';
import SiteShell from './components/SiteShell';
import GuestArchive from './components/GuestArchive';
import {
  DEFAULT_PROGRESS,
  clearProgress,
  loadProgress,
  saveProgress,
  unlockArchive,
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

  function openArchive() {
    setProgress((current) => unlockArchive(current));
  }

  return (
    <SiteShell progress={progress} onReset={resetArchive}>
      {progress.archiveUnlocked ? (
        <section className="connection-panel" aria-label="完整档案连接状态">
          <p>完整档案已连接。正在读取自我记录。</p>
        </section>
      ) : (
        <GuestArchive onArchiveUnlocked={openArchive} />
      )}
    </SiteShell>
  );
}
