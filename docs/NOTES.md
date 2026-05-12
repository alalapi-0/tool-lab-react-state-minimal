# 学习笔记（NOTES）

## 受控组件（Controlled Component）

这里 `<input value={text} onChange={...} />` 是典型写法：

- `value` 完全由 React state `text` 决定；
- 用户输入 → `onChange` → `setText` → state 更新 → 组件重渲染 → input 显示最新值。

## 和普通变量的对比实验（你可以在脑中推演）

假如写成：

```js
let text = '';
<input defaultValue="" onChange={(e) => { text = e.target.value; }} />
```

界面下方的 `{text}` **不会自动更新**，因为 React 不知道 `text` 变了。

笔记结束。
