import { useEffect, useState } from 'react';
import SiteShell from './components/SiteShell';
import GuestArchive from './components/GuestArchive';
import ArchiveHome from './components/ArchiveHome';
import RouteChoice from './components/RouteChoice';
import Ending from './components/Ending';
import {
  DEFAULT_PROGRESS,
  clearProgress,
  loadProgress,
  saveProgress,
  unlockArchive,
  unlockFinalGate,
  unlockMemories,
  chooseRoute,
} from './game/progress';
import type { Route } from './game/types';

export default function App() {
  const [progress, setProgress] = useState(loadProgress);
  const [choiceVisible, setChoiceVisible] = useState(true);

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

  function openFinalChoice() {
    setProgress((current) => unlockFinalGate(current));
    setChoiceVisible(true);
  }

  function selectRoute(route: Route) {
    setProgress((current) => chooseRoute(current, route));
  }

  return (
    <SiteShell progress={progress} onReset={resetArchive}>
      {progress.route !== null ? (
        <Ending route={progress.route} />
      ) : progress.finalGateUnlocked && choiceVisible ? (
        <RouteChoice onRouteChosen={selectRoute} onReturn={() => setChoiceVisible(false)} />
      ) : progress.archiveUnlocked ? (
        <ArchiveHome
          memoriesUnlocked={progress.memoriesUnlocked}
          finalGateUnlocked={progress.finalGateUnlocked}
          onMemoriesUnlocked={openMemories}
          onFinalUnlocked={openFinalChoice}
        />
      ) : (
        <GuestArchive onArchiveUnlocked={openArchive} />
      )}
    </SiteShell>
  );
}
