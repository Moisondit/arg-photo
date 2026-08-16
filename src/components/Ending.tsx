import type { Route } from '../game/types';

interface EndingProps {
  route: Route;
}

export default function Ending({ route }: EndingProps) {
  const isReset = route === 'reset';

  return (
    <section className="ending" aria-label={isReset ? '复位结局' : '补全结局'}>
      <p className="section-label">档案处理已结束</p>
      <h2>{isReset ? '复位完成' : '修复完成'}</h2>
      {isReset ? (
        <>
          <p>第 0 帧被保留。窗帘旁的人形重新退回无法确认的噪点，记录者没有再被替换。</p>
          <p>代价是与此事有关的虚构记忆和调查记录逐渐清空。他还活着，只是不记得自己曾留下这些档案。</p>
        </>
      ) : (
        <>
          <p>最后一次导出完成后，画面不再有缺失。窗帘旁的人影终于拥有了完整轮廓。</p>
          <p>记录者和解谜者的虚构数字痕迹被替换，账号仍在用他们熟悉的语气持续更新。</p>
        </>
      )}
      <p className="safety-note">这只是虚构档案。真实玩家不会失去记忆、账号或文件。</p>
    </section>
  );
}
