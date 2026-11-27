# Remotion 层叠剪纸音乐 MV

用 Remotion + React + SVG 制作的 9 镜头层叠剪纸动画 MV，全部画面由代码逐帧生成。

## 成品

| 项目 | 参数 |
| --- | --- |
| 静音版 | `out/paper-cut-mv.mp4`（无音轨，抖音配音用） |
| 带音轨版 | `out/paper-cut-mv-with-audio.mp4`（参考 BGM） |
| 时长 | 24.5 秒（735 帧 @ 30fps） |
| 分辨率 | 1920×1080（16:9） |
| 视频编码 | H.264（yuv420p） |
| 音频 | 静音版无音轨；带音轨版 AAC 48 kHz 立体声 |
| 参考节奏 | 用户录音 24.49s，用于提取 BPM 与卡点 |
| 节拍 | 143.55 BPM（librosa 检测），共 58 拍 |
| 画幅 | 16:9（竖屏 9:16 版本可另出） |

分镜切换点全部落在检测到的节拍帧上：

| # | 镜头 | 帧区间 | 时间 | 卡点 |
| --- | --- | --- | --- | --- |
| 1 | 启航 | 0–103 | 0.00–3.47s | 每拍升起一层纸浪，第 7 拍纸船出现 |
| 2 | 孤夜 | 104–167 | 3.47–5.60s | 灯笼每拍呼吸，星星按半拍闪烁 |
| 3 | 想着你 | 168–218 | 5.60–7.30s | 念想泡泡随拍逐级放大 |
| 4 | 不惶恐 | 219–308 | 7.30–10.30s | 第 76 帧纸鲸跃出（本段最强拍） |
| 5 | 人来人往 | 309–409 | 10.30–13.67s | 三层路人按拍错位行走 |
| 6 | 离开 | 410–512 | 13.67–17.10s | 第 462 帧两层纸幕向左右分开 |
| 7 | 感谢 | 513–602 | 17.10–20.10s | 每半拍升起一盏孔明灯 |
| 8 | 你眼中 | 603–665 | 20.10–22.20s | 相机推入虹膜，倒影显影 |
| 9 | 尾声 | 666–734 | 22.20–24.50s | 每拍落下一层纸浪，驶入月亮 |

## 环境

| 工具 | 版本 |
| --- | --- |
| Node.js | v22.23.1 (LTS) |
| npm | 10.9.8 |
| Git | 2.54.0 |
| TypeScript | 5.9.3 |
| React / React DOM | 19.2.3 |
| Remotion | 4.0.539 |
| @remotion/cli | 4.0.539 |
| @remotion/media | 4.0.539 |
| @remotion/media-utils | 4.0.539 |
| @remotion/shapes | 4.0.539 |
| @remotion/sfx | 4.0.539 |
| @remotion/transitions | 4.0.539 |
| @remotion/paths | 4.0.539 |
| FFmpeg | 9.0.1 (Homebrew) |
| Chrome | 156（用于渲染） |

Remotion 全系包版本锁定为 `4.0.539`。

## 常用命令

```bash
npm i            # 安装依赖（.npmrc 把缓存放到项目内 .npm-cache）
npm run dev      # Remotion Studio 预览
npm run render:mv        # 静音版 out/paper-cut-mv.mp4
npm run render:mv:audio  # 带音轨版 out/paper-cut-mv-with-audio.mp4
npm run still:mv   # 渲染海报帧 out/paper-cut-mv-poster.png
npm run typecheck  # TypeScript 检查
npm run lint       # ESLint + TypeScript
```

## 合成

| ID | 尺寸 | 时长 | 说明 |
| --- | --- | --- | --- |
| `PaperCutMV` | 1920×1080 @ 30fps | 735 帧 | 正式 MV，9 镜头剪纸动画 |
| `PaperCutTest` | 1920×1080 @ 30fps | 90 帧 | 剪纸风格测试合成 |
| `AudioBarsTest` | 1920×1080 @ 30fps | 90 帧 | 音频频谱驱动示例 |

## 节奏与歌词对应

静音版不包含音乐，时间轴按参考录音的 143.55 BPM 节拍表切分，方便你在抖音里把音乐对齐到第 0 帧后直接卡点。带音轨版把这段参考录音重新混入，仅用于内部预览。

> 带音轨版里的录音只适合内部对拍/给客户看；公开发布请使用抖音曲库或已授权音乐。

| 镜头 | 帧区间 | 对应歌词（录音转写，待核对） |
| --- | --- | --- |
| ① 启航 | 0–103 | 他追过多少…去看我 |
| ② 孤夜 | 104–167 | 孤单的黑暗… |
| ③ 想着你 | 168–218 | 只要想着你我就不会… |
| ④ 不惶恐 | 219–308 | …我就不会慌 |
| ⑤ 人来人往 | 309–409 | 时光的暗上… |
| ⑥ 离开 | 410–512 | 一开始你不用说… |
| ⑦ 感谢 | 513–602 | 感谢你的温暖 |
| ⑧ 你眼中 | 603–665 | 爱你我心难受 |
| ⑨ 尾声 | 666–734 | （尾奏） |

歌词来自 Whisper 对录音的转写，准确率有限；如果和实际歌词有出入，把准确文本发我即可替换对应镜头的内容与节奏。

节拍帧表写在 `src/mv/theme.ts` 的 `BEAT_FRAMES`，所有动画与镜头切换共用这张表。

## 目录结构

```
src/
  index.ts                    # registerRoot
  Root.tsx                    # 合成注册
  mv/
    theme.ts                  # 配色、分镜时间轴、节拍表、缓动工具
    art.tsx                   # 剪纸图形库：月亮/星星/云/纸船/男孩/女孩/孔明灯/人群
    MV.tsx                    # 音频 + 9 个 Sequence 时间轴
    scenes/
      Scene01SetSail.tsx      # ① 启航
      Scene02LonelyNight.tsx  # ② 孤夜
      Scene03ThinkingOfYou.tsx# ③ 想着你
      Scene04NoFear.tsx       # ④ 不惶恐
      Scene05Crowd.tsx        # ⑤ 人来人往
      Scene06Farewell.tsx     # ⑥ 离开
      Scene07Gratitude.tsx    # ⑦ 感谢
      Scene08InYourEyes.tsx   # ⑧ 你眼中
      Scene09Ending.tsx       # ⑨ 尾声
public/
  bgm-source.m4a              # 参考录音（不进入成片）
  bgm.wav                     # 参考 WAV
  bgm-normalized.wav          # 归一化参考 WAV
  test-tone.wav               # 环境测试音
out/
  paper-cut-mv.mp4            # 最终成片
  paper-cut-mv-poster.png     # 海报帧
```

## 渲染说明

- 本机沙箱无法写 `~/Library/Caches/remotion`，`remotion.config.ts` 自动改用系统 Chrome 并设置 `chrome-for-testing` 模式。
- 使用 PNG 帧渲染（`Config.setVideoImageFormat("png")`），并用 `--concurrency=1` 单页渲染，避免该环境下多页并行时偶发的 3×3 分块瑕疵。
- 已移除所有 `mix-blend-mode` 与大范围滤镜；此前混合模式会触发 Chrome 分块渲染，导致单帧画面重复。纸张质感改由分层暗色投影、边缘高光与色阶过渡表现。
- 画面为 2D 层叠剪纸：每层纸张用偏移暗色副本做厚度与投影，避免大面积 SVG 滤镜在渲染管线中的不稳定。

## Remotion Agent Skills

官方 12 个 Skills 位于 `../.dsh/skills`，项目内经 `.dsh/skills` 软链接引用，含 `remotion-best-practices`、`remotion-create`、`remotion-markup`、`remotion-render`、`remotion-studio` 等。
