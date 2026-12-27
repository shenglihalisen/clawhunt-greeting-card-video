# 验收 rubric（可判定 是 / 否）

## 一、视觉（Visual）
| 编号 | 达标条件（是/否） | 复核方法 |
|---|---|---|
| V1 | 8 个镜头画面与 `inputs/storyboard.md` 的时间表逐镜头一致（片头雪景→灯笼→贺卡展开→逐字祝福→烟花→星空寄语→落款盖印→定格） | 分别定位 t=1000/5000/9000/13000/18000/22000/26000/29000 ms 截图比对分镜 |
| V2 | 3 套主题配色与 `inputs/palette.json` 的背景、强调色、文字色一致 | 切换主题逐帧比对色值 |
| V3 | 1920×1080 横屏、1080×1920 竖屏两种画幅下标题、贺卡、落款、印章均在画布安全区内无裁切 | 两种画幅各截 3 帧核对边界 |
| V4 | 动画连续无跳变：镜头间有淡入/叠化/缩放过渡，帧间无闪烁 | 连续播放观察；`all_scenes_rendered=true` |

## 二、功能（Functional）
| 编号 | 达标条件（是/否） | 复核方法 |
|---|---|---|
| F1 | 点击「播放/暂停」或按 Space 可开始与暂停，时间轴停止推进 | 操作后读取 `#time-label` |
| F2 | 「重播」从 00:00.0 开始；拖动滑块可定位到任意镜头，画面随 t 重绘 | 拖到 18000ms 应显示 S05_FIREWORKS |
| F3 | 切换 3 个主题按钮后画面配色立即变化 | 逐按钮点击截图 |
| F4 | 修改标题/第一行/第二行/落款输入框后，贺卡文字实时更新 | 输入后读取画布文字 |
| F5 | 横屏/竖屏按钮切换后画布内部分辨率分别为 1920×1080 与 1080×1920 | 读取 canvas.width/height |

## 三、定量（Quantitative）
| 编号 | 达标条件（是/否） | 复核方法 |
|---|---|---|
| Q1 | `duration_ms = 30000`，`fps = 30`，`frames = 900` | `?verify=1` 输出 JSON |
| Q2 | `scenes = 8` 且 8 个 scene_id 的帧数均 >0，合计 900 | `scene_frame_counts` 求和 |
| Q3 | `all_scenes_rendered = true`，`console_errors = 0`，`error_sample = []` | 输出 JSON |
| Q4 | `portrait_frames_ok = 24`，`portrait_errors = 0` | 输出 JSON |
| Q5 | `external_requests = 0`；页面 Network 仅加载本地 4 个脚本与 1 个样式 | DevTools Network |

## 四、反向检查（空提交 / 不完整实现不通过）
- 删除 `solution/` 或 `timeline.js` 后页面无画布输出、`?verify=1` 无 JSON → 不通过。
- 把 `drawCardFrame` 改为空函数：`all_scenes_rendered` 仍为 true 但截图 V1–V4 全否 → 不通过（视觉组为必过项）。
- 硬编码 `verify()` 返回固定 JSON：无法通过 Q5 的 Network 检查与 F1–F5 交互检查。
