# 逐条可判定验收清单（是 / 否）

| # | 验收标准 | 达标条件 | 复核方法 | 结果 |
|---|---|---|---|---|
| 1 | 标准1 四部分齐全，一个目录/仓库 | brief.md、inputs/（storyboard.md、palette.json、copy.json、reference.svg）、solution/（index.html、style.css、timeline.js、scenes.js、app.js、README.md）、rubric.md 全部存在 | `git ls-files` 与 MANIFEST.md 比对 | 是 |
| 2 | 标准1 结构/格式说明 | solution/README.md 列文件作用与 R1–R10 对照；全部文本 UTF-8 | 阅读 README、文件编码检查 | 是 |
| 3 | 标准2 干净环境启动运行 | `cd solution && python -m http.server 8080` 打开 `?verify=1` 输出 JSON 无 error | 浏览器与 Node 校验脚本 | 是 |
| 4 | 标准2 与原始需求逐条对应 | R1–R10 每条在 README 有实现位置；verify 输出 duration_ms=30000、fps=30、frames=900、scenes=8、all_scenes_rendered=true | `?verify=1` JSON | 是 |
| 5 | 标准3 视觉 rubric | V1–V4 均为可判定是/否条件并附复核方法 | 阅读 rubric.md | 是 |
| 6 | 标准3 功能 rubric | F1–F5 均为可判定是/否条件并附复核方法 | 阅读 rubric.md | 是 |
| 7 | 标准3 定量 rubric | Q1–Q5 均为可判定是/否条件并附复核方法 | 阅读 rubric.md | 是 |
| 8 | 标准4 来源与授权 | PROVENANCE.md 列明 MIT/CC0-1.0，授权覆盖 AI 训练评测并允许改写 | 阅读 PROVENANCE.md、LICENSE | 是 |
| 9 | 标准5 场景题型不重复 | 选题「节日贺卡·代码生成视频·专家」、种子 20261227、8 镜头分镜与文案均为本单原创 | CHECKLIST 唯一性声明与版本 hash | 是 |
| 10 | 反向检查 | 空提交/缺 timeline.js/空绘制/硬编码 verify 均不通过 | 见 rubric.md 第四节 | 是 |
