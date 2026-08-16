import { useEffect, useState } from 'react';
import SiteShell from './components/SiteShell';
import GuestArchive from './components/GuestArchive';
import ArchiveHome from './components/ArchiveHome';
import {
  DEFAULT_PROGRESS,
  clearProgress,
  loadProgress,
  saveProgress,
  unlockArchive,
  unlockMemories,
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

  function openMemories() {
    setProgress((current) => unlockMemories(current));
  }

  return (
    <SiteShell progress={progress} onReset={resetArchive}>
      {progress.archiveUnlocked ? (
        <ArchiveHome memoriesUnlocked={progress.memoriesUnlocked} onMemoriesUnlocked={openMemories} />
      ) : (
        <GuestArchive onArchiveUnlocked={openArchive} />
      )}
    </SiteShell>
  );
}
