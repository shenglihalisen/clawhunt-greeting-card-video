# 拾光贺卡 · 参考成品构建与启动说明

纯原生 HTML5 + Canvas 2D，零 npm、零构建步骤、零外部素材。

## 启动
```sh
cd solution
python -m http.server 8080
# 浏览器打开：
#   http://127.0.0.1:8080/             交互模式（播放/暂停/拖动/换主题/改文案）
#   http://127.0.0.1:8080/?verify=1    自动验收，结果 JSON 显示在右侧 #verify-result
```

## 文件
| 文件 | 作用 |
|---|---|
| `index.html` | 页面结构：画布、播放控制、主题/文案/画幅面板、验收输出 |
| `style.css` | 深色控制台样式，980px / 480px 两档响应式 |
| `timeline.js` | 时间轴引擎：30s/30fps/900 帧、8 镜头时间表、3 主题、3 组文案、播放控制、`verify()` |
| `scenes.js` | `drawCardFrame(ctx, t, opt)`：8 个镜头的确定性程序化绘制（雪花、灯笼、贺卡展开、打字机、烟花、星空连线、落款盖印、定格） |
| `app.js` | 交互绑定：按钮、时间轴滑块、主题/文案输入、键盘快捷键、`?verify=1` 入口 |

## 需求对照（R1–R10）
| 需求 | 实现位置 |
|---|---|
| R1 30s/30fps/900 帧 | `timeline.js` 常量 `DURATION/FPS/FRAMES`；`verify()` 逐帧调用 `render` |
| R2 8 镜头 | `SCENES` 数组；`scenes.js` 按 `sceneAt(t).id` 分支绘制 |
| R3 播放/暂停/重播 | `play()/pause()/toggle()/replay()`；`#btn-play`、`#btn-replay`、Space |
| R4 时间轴定位 | `#scrub` range → `seek(ms)`；←/→ 每次 ±1000/FPS |
| R5 3 套主题 | `THEMES`（snow/gold/aurora），与 `inputs/palette.json` 一致；`setTheme(i)` |
| R6 文案参数化 | `GREETINGS` 与 `inputs/copy.json` 一致；`setGreetingText(patch)` 实时重绘 |
| R7 横竖画幅 | `setPortrait(flag)` → 1920×1080 / 1080×1920；`geo()` 自适应布局 |
| R8 零外链 | 无 fetch/XHR/外链资源；所有图形由 Canvas 指令绘制 |
| R9 键盘可达 | `app.js` keydown：Space、ArrowLeft、ArrowRight |
| R10 无异常 | `verify()` 统计 `console_errors` 与 `error_sample` |

## 验收输出字段
`duration_ms, fps, frames, frames_expected, scenes, scene_frame_counts, all_scenes_rendered, portrait_frames_ok, portrait_errors, external_requests, console_errors, error_sample`
