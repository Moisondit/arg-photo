import type { ReactNode } from 'react';
import type { Progress } from '../game/types';

interface SiteShellProps {
  children: ReactNode;
  progress: Progress;
  onReset: () => void;
}

function phaseLabel(progress: Progress): string {
  if (progress.route !== null) {
    return '档案已归档';
  }

  if (progress.finalGateUnlocked) {
    return '终章处理';
  }

  if (progress.memoriesUnlocked) {
    return '记忆档案';
  }

  if (progress.archiveUnlocked) {
    return '完整档案';
  }

  return '公开档案';
}

export default function SiteShell({ children, progress, onReset }: SiteShellProps) {
  return (
    <div className="site-shell">
      <header className="site-header">
        <p className="site-kicker">视频修复档案 / 离线记录</p>
        <div className="site-heading-row">
          <div>
            <h1>留白修复所 / 修复档案</h1>
            <p aria-live="polite" role="status" className="phase-label">
              {phaseLabel(progress)}
            </p>
          </div>
          <button type="button" className="reset-button" onClick={onReset}>
            从头查看档案
          </button>
        </div>
      </header>
      <nav aria-label="档案导航" className="archive-nav">
        <span>公开记录</span>
        <span aria-hidden="true">/</span>
        <span>完整档案</span>
        <span aria-hidden="true">/</span>
        <span>记忆</span>
      </nav>
      <main>{children}</main>
    </div>
  );
}
