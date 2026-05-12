# tool-lab-react-state-minimal

专门练习 **React 状态（state）**：输入框输入什么，下面的预览区就同步显示什么。

## 这个工具是什么

- 仍然是 **React + Vite**（工具链与上一个实验相同）。
- 本仓库把注意力放在 **`useState`**：组件如何「记住」会变的界面数据。

## 这个最小实验验证什么

- **state 不是普通变量**：修改普通局部变量不会让 React 重新画界面。
- **调用 `setXxx(newValue)`**：React 才会调度更新，组件函数再跑一次，界面跟着变。

## 为什么程序员常用「这种状态模型」

- UI = f(state)：界面由状态推导出来，逻辑更清晰。
- React 可以在多次渲染之间做优化（批量更新、虚拟 DOM diff），大型应用仍可维护。

## 安装步骤

```bash
cd tool-lab-react-state-minimal
npm install
```

## 运行步骤

```bash
npm run dev
```

浏览器打开终端提示的地址（多为 `http://localhost:5173`）。

## 成功后应该看到什么

- 上方输入框打字时，下方「实时预览」**同步变化**。
- 清空输入框时，预览回到占位提示文案。

## 常见失败原因

| 现象 | 可能原因 |
| --- | --- |
| 输入后预览不变 | `value` / `onChange` 未配对；或没有用 `setText` |
| 光标乱跳 | 受控组件写法错误（少见）；检查是否用了错误的 key |

## 下一步可以怎么扩展

- 加一个「清空」按钮：`setText('')`。
- 统计字数：`text.length`。
- 试用第二个 state：`useState(0)` 记录「输入了多少次变更」（在 `onChange` 里更新）。

## 安全注意事项

- 纯前端演示；请勿把任意字符串当作 HTML 插入页面（本仓库用的是 `{text}` 文本渲染，已是安全的）。

## 推荐阅读顺序

若还不熟悉 React/Vite，请先完成姊妹仓库 **`tool-lab-react-vite-minimal`**。

笔记：[`docs/NOTES.md`](./docs/NOTES.md)。
