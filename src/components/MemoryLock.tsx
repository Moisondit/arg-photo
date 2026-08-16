import { useState } from 'react';
import type { FormEvent } from 'react';
import { validateMemoryPassword } from '../game/progress';

interface MemoryLockProps {
  onMemoriesUnlocked: () => void;
}

export default function MemoryLock({ onMemoriesUnlocked }: MemoryLockProps) {
  const [alignment, setAlignment] = useState(45);
  const [showSentVersion, setShowSentVersion] = useState(false);
  const [restoredCount, setRestoredCount] = useState(0);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  function restoreMessage(index: number) {
    if (index === restoredCount + 1) {
      setRestoredCount(index);
    }
  }

  function submitPassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (validateMemoryPassword(password)) {
      onMemoriesUnlocked();
      return;
    }

    setError('档案拒绝此口令。');
  }

  return (
    <section className="memory-lock" aria-label="锁定记忆">
      <div>
        <p className="section-label">记忆档案 / 加密</p>
        <h2>无法确认的部分</h2>
        <p>三条记录被写入了不同的校验方式。它们不该被合并成一段新画面。</p>
      </div>

      <div className="memory-clues">
        <section>
          <h3>日常动态：客厅校对</h3>
          <label htmlFor="alignment">修复前后对齐</label>
          <input
            id="alignment"
            type="range"
            min="0"
            max="100"
            value={alignment}
            onChange={(event) => setAlignment(Number(event.target.value))}
          />
          {alignment === 50 ? <p className="memory-fragment">空白</p> : <p>差异区尚未对齐。</p>}
        </section>

        <section>
          <h3>历史粉丝留言</h3>
          <p>{showSentVersion ? '发送时：这不是需要补造的画面。' : '当前：这需要补造的画面。'}</p>
          <button type="button" onClick={() => setShowSentVersion((current) => !current)}>
            查看发送时版本
          </button>
          {showSentVersion ? <p className="memory-fragment">不是</p> : null}
        </section>

        <section>
          <h3>技术交流群</h3>
          <p>未发送记录：{restoredCount} / 3</p>
          {[1, 2, 3].map((index) => (
            <button
              key={index}
              type="button"
              disabled={index !== restoredCount + 1}
              onClick={() => restoreMessage(index)}
            >
              恢复第 {index} 条
            </button>
          ))}
          {restoredCount === 3 ? <p className="memory-fragment">错误</p> : null}
        </section>
      </div>

      <form className="memory-password-form" onSubmit={submitPassword}>
        <label htmlFor="memory-password">记忆口令</label>
        <input
          id="memory-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          autoComplete="off"
        />
        {error ? <p className="form-error" role="alert">{error}</p> : null}
        <button type="submit">校验记忆口令</button>
      </form>
    </section>
  );
}
