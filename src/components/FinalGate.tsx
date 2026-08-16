import { useState } from 'react';
import type { FormEvent } from 'react';
import { validateFinalTrigger } from '../game/progress';

interface FinalGateProps {
  memoriesUnlocked: boolean;
  onFinalUnlocked: () => void;
}

export default function FinalGate({ memoriesUnlocked, onFinalUnlocked }: FinalGateProps) {
  const [trigger, setTrigger] = useState('');
  const [error, setError] = useState('');

  if (!memoriesUnlocked) {
    return <p className="final-gate-locked">记忆档案尚未开放。</p>;
  }

  function submitTrigger(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const isValid = validateFinalTrigger(
      { archiveUnlocked: true, memoriesUnlocked, finalGateUnlocked: false, route: null },
      trigger,
    );

    if (isValid) {
      onFinalUnlocked();
      return;
    }

    setError('档案拒绝此触发词。');
  }

  return (
    <section className="final-gate" aria-label="终章命令">
      <p className="section-label">终章命令 / 待校验</p>
      <h2>第 0 帧</h2>
      <p>色道记录：红色仍保留对象名。保留操作写作 KEEP；从第 0 帧开始。命令格式：动作_对象_序号。</p>
      <p className="qq-handoff">QQ群相册的“窗帘”图片仍留有最后一段对象名。</p>
      <form onSubmit={submitTrigger}>
        <label htmlFor="final-trigger">最终触发词</label>
        <input
          id="final-trigger"
          value={trigger}
          onChange={(event) => setTrigger(event.target.value)}
          autoComplete="off"
        />
        {error ? <p className="form-error" role="alert">{error}</p> : null}
        <button type="submit">校验最终触发词</button>
      </form>
    </section>
  );
}
