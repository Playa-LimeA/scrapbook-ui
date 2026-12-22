# Scrapbook UI

[npm](https://www.npmjs.com/package/scrapbook-ui) · [Skill 指南](skill/SKILL.md) · [离线参考页](skill/references/icon-library.html) · [署名与使用说明](NOTICE.md)

Codex skill for kawaii scrapbook web interfaces with 234 local SVGs, illustrated navigation, sticker lettering and an offline icon browser.

为网页设计手账风界面。附 234 枚 SVG、可离线搜索的图标库、贴纸字标与导航示例，以及配色和交互动效指南。

<p align="center"><img src="skill/assets/icons/stickers/strawberry-cake.svg" width="62" height="62" alt="strawberry cake"> <img src="skill/assets/icons/stickers/polaroid.svg" width="62" height="62" alt="polaroid"> <img src="skill/assets/icons/stickers/lemon-soda.svg" width="62" height="62" alt="lemon soda"> <img src="skill/assets/icons/stickers/cassette.svg" width="62" height="62" alt="cassette"> <img src="skill/assets/icons/stickers/love-letter.svg" width="62" height="62" alt="love letter"> <img src="skill/assets/icons/stickers/shooting-star.svg" width="62" height="62" alt="shooting star"></p>

## 安装 · Install

需要 Node.js 18.18 或更高版本和 npx。进入项目根目录，运行下面的命令。

~~~sh
npx scrapbook-ui@latest
~~~

默认安装到当前目录下的 `.agents/skills/scrapbook-ui/`。如需在所有项目使用，请改用以下命令。

~~~sh
npx scrapbook-ui@latest --global
~~~

| 选项 | 安装位置或行为 |
| --- | --- |
| 默认 | `./.agents/skills/scrapbook-ui/` |
| `--global` | `~/.agents/skills/scrapbook-ui/` |
| `--dir ./download` | `./download/scrapbook-ui/` |
| `--dry-run` | 显示安装目录并检查冲突，不写入技能文件 |
| `--help` | 查看命令帮助 |

技能目录已经存在时，内容相同会跳过，内容不同时会保留原文件并停止。升级时可以先下载到另一个目录，对比并备份本地修改。

克隆仓库后，在仓库根目录执行 `node bin/install.cjs --global` 即可从本地安装。离线参考页可以下载后用浏览器打开。

## 使用 · Usage

在 [Codex](https://developers.openai.com/codex/skills/) 里输入 `$scrapbook-ui`，或者在技能列表中选择 Scrapbook UI。如果没有出现，可以重新启动客户端。

> $scrapbook-ui 请给我的个人博客做一个手账风导航栏，用现成的图标和贴纸字标，适配手机并支持键盘操作。

在浏览器打开 `references/icon-library.html` 即可离线搜索、复制或下载 SVG。查看 `references/wordmark.html` 和 `references/navigation-icons.html` 了解贴纸字标和导航的绘制方法。

如果在本地添加图标，请同步编辑 `references/icon-library.md`，然后在技能目录运行以下命令重建索引。

~~~sh
python -X utf8 scripts/build-icon-library.py
~~~

图标来自 [scrapbook-icons 1.1.0](https://www.npmjs.com/package/scrapbook-icons/v/1.1.0)。如需 React 组件或 JavaScript API，请单独安装图标包。

安装过程只复制文件。附带的可选脚本使用 Python 3 标准库。安装器不会改动项目的 `package.json`、锁文件或编辑器配置。

## Quick reference

Run the first command above from your project root, or add `--global` for the current user. Use `--dir ./download` to save a standalone copy. Existing files are never overwritten. Open Codex and mention `$scrapbook-ui` in a prompt. The bundled guide is written in Chinese. The offline examples need only a browser. Optional scripts use Python 3.

## 来源 · Credits

AI 公寓角色形象设定参考 [ZipZipPipe](https://space.bilibili.com/4168597)。使用相关资料时请保留原有署名和许可说明，详见 `NOTICE.md`。
