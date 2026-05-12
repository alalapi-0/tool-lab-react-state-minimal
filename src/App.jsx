import { useState } from 'react';

/**
 * React State（状态）最小实验
 *
 * useState 返回一对值：[当前状态, 更新状态的函数]
 * - 「状态」不是普通变量：你不能写 let text = '' 然后在输入时直接 text = xxx 指望界面更新。
 * - 必须通过 setText(...) 更新，React 才知道「数据变了」，才会重新渲染组件函数。
 */
export default function App() {
  // text：输入框里显示的文字；setText：修改文字的唯一推荐入口
  const [text, setText] = useState('');

  return (
    <main style={{ padding: '2rem', fontFamily: 'system-ui, sans-serif', maxWidth: '40rem' }}>
      <h1>React State 最小实验</h1>

      <label htmlFor="live-input" style={{ display: 'block', marginBottom: '1rem' }}>
        输入文字：
        <input
          id="live-input"
          type="text"
          value={text}
          // onChange：每次键盘输入都会触发；用 e.target.value 取出最新字符串
          onChange={(e) => setText(e.target.value)}
          placeholder="试试打字……"
          style={{ marginLeft: '0.5rem', padding: '0.35rem 0.5rem', minWidth: '16rem' }}
        />
      </label>

      <section>
        <h2 style={{ fontSize: '1.1rem' }}>实时预览</h2>
        <p
          style={{
            minHeight: '3rem',
            border: '1px dashed #94a3b8',
            padding: '0.75rem',
            borderRadius: '8px',
            background: '#f8fafc',
          }}
        >
          {text.length === 0 ? '（这里会同步显示上面的输入内容）' : text}
        </p>
      </section>
    </main>
  );
}
