import type { Route } from '../game/types';

interface RouteChoiceProps {
  onRouteChosen: (route: Route) => void;
  onReturn: () => void;
}

export default function RouteChoice({ onRouteChosen, onReturn }: RouteChoiceProps) {
  return (
    <section className="route-choice" aria-label="终章路线选择">
      <p className="section-label">连接已恢复</p>
      <h2>谁在留下这段记录？</h2>
      <p className="connection-copy">“第 0 帧的空白还在。” / “缺失部分已可以导出。”</p>
      <p className="irreversible-warning">此操作将开始一条不可逆的档案处理流程。</p>
      <div className="route-cards">
        <article className="route-card">
          <p className="section-label">原账号主记录</p>
          <p>不要再导出。第 0 帧的空白不是错误。</p>
          <button type="button" onClick={() => onRouteChosen('reset')}>保持空白</button>
        </article>
        <article className="route-card">
          <p className="section-label">异常模仿记录</p>
          <p>已经找到缺失部分。完成最后一次导出。</p>
          <button type="button" onClick={() => onRouteChosen('complete')}>继续补全</button>
        </article>
      </div>
      <button type="button" className="return-button" onClick={onReturn}>返回记录</button>
    </section>
  );
}
