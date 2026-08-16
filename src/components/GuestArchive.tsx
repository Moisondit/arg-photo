import { useState } from 'react';
import type { FormEvent } from 'react';
import {
  ARCHIVE_CLUE,
  GUEST_CHAT_TRIGGER,
  NOISE_REPLIES,
  PUBLIC_ARCHIVE_FILES,
} from '../game/content';
import { validateArchiveLogin } from '../game/progress';

interface GuestArchiveProps {
  onArchiveUnlocked: () => void;
}

interface ChatMessage {
  id: number;
  sender: 'archive' | 'player';
  text: string;
  corrupting?: boolean;
}

let messageSequence = 0;

function nextMessageId(): number {
  messageSequence += 1;
  return messageSequence;
}

function randomNoiseReply(): string {
  const index = Math.floor(Math.random() * NOISE_REPLIES.length);
  return NOISE_REPLIES[index];
}

export default function GuestArchive({ onArchiveUnlocked }: GuestArchiveProps) {
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: nextMessageId(), sender: 'archive', text: '只读档案已接入。输入记录以继续。' },
  ]);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  function submitChat(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (chatInput.length === 0) {
      return;
    }

    const sentMessage: ChatMessage = {
      id: nextMessageId(),
      sender: 'player',
      text: chatInput,
      corrupting: true,
    };
    const reply: ChatMessage = {
      id: nextMessageId(),
      sender: 'archive',
      text: chatInput === GUEST_CHAT_TRIGGER ? ARCHIVE_CLUE : randomNoiseReply(),
    };

    setMessages((current) => [...current, sentMessage, reply]);
    setChatInput('');
  }

  function submitLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (validateArchiveLogin(username, password)) {
      onArchiveUnlocked();
      return;
    }

    setLoginError('凭据无法验证。请检查档案编号。');
  }

  return (
    <section className="guest-archive" aria-label="公开档案">
      <div className="guest-introduction">
        <p className="section-label">公开修复记录</p>
        <h2>只读源文件索引</h2>
        <p>文件已按最后校验日期排列。部分记录没有可用预览。</p>
        <ol className="source-file-list">
          {PUBLIC_ARCHIVE_FILES.map((file) => (
            <li key={file.name}>
              <time dateTime={file.date}>{file.date}</time>
              <code>{file.name}</code>
            </li>
          ))}
        </ol>
      </div>

      <div className="guest-tools">
        <section className="chat-panel" aria-label="站内记录窗口">
          <div className="panel-heading">
            <p className="section-label">记录窗口</p>
            <span>离线</span>
          </div>
          <div className="chat-log" aria-live="polite">
            {messages.map((message) => (
              <p
                key={message.id}
                className={`chat-message chat-message-${message.sender}${message.corrupting ? ' corrupting-message' : ''}`}
              >
                {message.text}
              </p>
            ))}
          </div>
          <form className="chat-form" onSubmit={submitChat}>
            <label htmlFor="guest-chat-input">输入记录</label>
            <div className="form-row">
              <input
                id="guest-chat-input"
                value={chatInput}
                onChange={(event) => setChatInput(event.target.value)}
                autoComplete="off"
              />
              <button type="submit">发送</button>
            </div>
          </form>
        </section>

        <section className="login-panel" aria-label="完整档案登录">
          <p className="section-label">完整档案</p>
          <h2>受限记录</h2>
          <p>用户名已在本档案系统中登记。</p>
          <form onSubmit={submitLogin}>
            <label htmlFor="archive-username">档案用户名</label>
            <input
              id="archive-username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              autoComplete="username"
            />
            <label htmlFor="archive-password">档案密码</label>
            <input
              id="archive-password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
            />
            {loginError ? <p className="form-error" role="alert">{loginError}</p> : null}
            <button type="submit">进入完整档案</button>
          </form>
        </section>
      </div>
    </section>
  );
}
