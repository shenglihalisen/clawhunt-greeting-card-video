# 拾光贺卡 · Visual Coding 代码生成视频题包（节日贺卡 · 专家）

一道完整的 Visual Coding 创意编程评测题：给定分镜、配色与文案，用代码交付可运行、可交互、可渲染的 30 秒节日贺卡视频网页。四部分齐全：原始需求、输入素材、参考成品、验收 rubric。

## 目录结构与格式
```
greeting-card/                 题包根目录（一个仓库）
├── brief.md                   原始需求 R1–R10、三轮演进、合规边界
├── inputs/
│   ├── storyboard.md          8 镜头分镜与转场时间表（30s）
│   ├── palette.json           3 套主题配色令牌（snow / gold / aurora）
│   ├── copy.json              3 组祝福文案（合成，无真实个人信息）
│   └── reference.svg          参考分镜图（自绘矢量）
├── solution/                  可运行参考成品
│   ├── index.html             画布 + 播放控制 + 主题/文案/画幅面板
│   ├── style.css              样式（980px / 480px 响应式）
│   ├── timeline.js            时间轴引擎：30s / 30fps / 900 帧、8 镜头、3 主题、verify()
│   ├── scenes.js              drawCardFrame(ctx, t, opt)：8 镜头确定性程序化绘制
│   ├── app.js                 交互绑定与 ?verify=1 入口
│   └── README.md              构建与启动说明、R1–R10 需求对照表
├── rubric.md                  视觉 / 功能 / 定量 可判定（是/否）验收表 + 反向检查
├── CHECKLIST.md               逐条验收清单（是/否）
├── MANIFEST.md                文件清单、格式与编码
├── PROVENANCE.md              来源与授权说明（MIT / CC0-1.0）
├── LICENSE
├── CHECKSUMS.sha256           SHA-256 校验清单
├── verification-evidence.json 自动验收实测输出
└── .git/                      版本历史（tag v0.1 / v0.2 / v0.3）
```
全部文本文件 UTF-8、LF；无二进制依赖；无外部 CDN、字体、图片、视频或音频。

## 启动与验收
```sh
cd solution && python -m http.server 8080
# 交互：  http://127.0.0.1:8080/
# 验收：  http://127.0.0.1:8080/?verify=1   → 右侧 #verify-result 输出 JSON
```
`?verify=1` 逐帧渲染 900 帧并额外渲染 24 帧竖屏，输出：
`duration_ms=30000, fps=30, frames=900, scenes=8, all_scenes_rendered=true, portrait_frames_ok=24, portrait_errors=0, external_requests=0, console_errors=0`。

## 复核命令
```sh
git log --oneline --decorate
git tag -l
sha256sum -c CHECKSUMS.sha256
```
