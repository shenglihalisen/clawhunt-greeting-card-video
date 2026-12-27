# 自审与质量审查报告（拾光贺卡 · 代码生成视频题包）

- 审查对象：`solution/timeline.js`、`scenes.js`、`app.js`、`index.html`、`style.css`、`inputs/storyboard.md`、`palette.json`、`copy.json`、`reference.svg`
- 审查方法：① Node Canvas 2D stub 下执行 `?verify=1` 逐帧渲染 900 帧 + 24 帧竖屏；② 代码走读（时间轴、8 镜头切换、主题/文案参数、键盘、画幅）；③ 合规走读。
- 审查结论：无需修改代码；自动验收 900/900 帧、8 镜头全覆盖、竖屏 24 帧零错误。

## 一、检查记录

| 编号 | 级别 | 检查项 | 结果 |
|---|---|---|---|
| V-01 | — | 时间轴：DURATION=30000ms、FPS=30、FRAMES=900；`sceneAt(t)` 返回首个 `t < end` 的镜头，t=29966.7ms 落在 S08_FINAL_HOLD | 通过 |
| V-02 | — | 8 镜头帧数分布：S01 105、S02 120、S03 120、S04 135、S05 135、S06 120、S07 105、S08 60，合计 900 | 通过 |
| V-03 | — | 竖屏 1080×1920：`geo()` 按 portrait 调整贺卡宽高、字号与纵向位置，24 帧无异常 | 通过 |
| V-04 | 低 | 切换竖屏时 `canvas.width` 变化会清空画布，但 `render()` 随即重绘；已确认无空白帧 | 已知行为，正常 |
| V-05 | 低 | `setGreetingText()` 仅修改内存中的 `GREETINGS`，不回写 `inputs/copy.json` | 设计如此（输入素材保持只读） |
| V-06 | 低 | 逐帧渲染验证在 Node Canvas stub 下完成，真实浏览器像素效果需人工按 rubric V1–V4 走查 | 已知边界 |

## 二、确定性走读
- 所有动画仅由时间 `t` 与固定常数决定：雪花位置由 `prand(i)` 与 `t` 计算，灯笼摆动用 `sin(local/800+i)`，烟花粒子由 `prand(i+seed)` 生成，无 `Math.random()`、无 `Date.now()` 参与画面。
- `app.js` 的播放循环：暂停时重置 `lastTick=0`，恢复播放首帧 `dt=0`，不会出现时间跳跃。

## 三、合规与授权
代码原创 MIT；分镜、配色、文案与参考分镜图原创 CC0-1.0；零外部图片、字体、音频或 CDN；不含真实个人信息。

## 四、残余风险
- 未提供视频文件导出（WebM/MP4 编码），本包定位为“代码实时渲染 + 可交互播放”的参考成品；如需离线成片可后续扩展 `MediaRecorder`。
