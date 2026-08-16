import MemoryLock from './MemoryLock';
import FinalGate from './FinalGate';

interface ArchiveHomeProps {
  memoriesUnlocked: boolean;
  finalGateUnlocked: boolean;
  onMemoriesUnlocked: () => void;
  onFinalUnlocked: () => void;
}

export default function ArchiveHome({
  memoriesUnlocked,
  finalGateUnlocked,
  onMemoriesUnlocked,
  onFinalUnlocked,
}: ArchiveHomeProps) {
  return (
    <section className="archive-home" aria-label="完整档案">
      <div className="archive-summary">
        <p className="section-label">archive_07 / 自我记录</p>
        <h2>完整档案已连接</h2>
        <p>记录者反复写下同一组校验：它叫“缺损”，不是“人”；不要直接处理原始文件；童年家庭录像的缺帧让他开始学习修复。</p>
      </div>

      <div className="archive-records">
        <section>
          <h3>日常动态</h3>
          <p>06.21 / 导出次数不能修复未知部分。画面缺失时，保留空白。</p>
        </section>
        <section>
          <h3>历史粉丝留言</h3>
          <p>“能不能把窗帘后的影子补出来？”记录者没有回复。</p>
        </section>
        <section>
          <h3>技术交流群记录</h3>
          <p>三条未发送的信息被红色感叹号截断。</p>
        </section>
      </div>

      {memoriesUnlocked ? (
        <>
          <section className="memory-unlocked" aria-label="已解锁记忆">
            <p className="section-label">记忆档案 / 已解锁</p>
            <h2>不要修复它。</h2>
            <p>每导出一次，画面里就会多一个人。</p>
          </section>
          {finalGateUnlocked ? null : <FinalGate memoriesUnlocked onFinalUnlocked={onFinalUnlocked} />}
        </>
      ) : (
        <MemoryLock onMemoriesUnlocked={onMemoriesUnlocked} />
      )}
    </section>
  );
}
