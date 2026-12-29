# BranchQuest · The Last Ferry

[Play in English or Chinese](https://samuelnnorto-crypto.github.io/branchquest/) · [Inspect the routes, with spoilers](https://samuelnnorto-crypto.github.io/branchquest/docs/routes.html) · [中文说明](#中文说明)

A letter slips under a ferry office window at midnight. It comes from a street that went underwater eighteen years ago. You have until sunrise to decide where to ring a bell.

[![A moonlit harbor, two destinations and an unopened mystery](docs/preview.png)](https://samuelnnorto-crypto.github.io/branchquest/)

## English

Choose the lighthouse or the bell workshop. Follow one clue out to sea or visit both places. Each route ends in a short illustrated scene. There's no countdown, and a wrong answer never consumes an attempt. Play by tapping the map, using the written choices or tabbing between controls.

- Twelve scenes, two mechanical puzzles, six successful routes and four collectible endings.
- Change language mid-puzzle, rewind a choice or replay while keeping discovered endings.
- An original, seeded SVG harbor with an animated ferry, changing lights, optional synthesized surf and reduced-motion support.
- Choices and unlocked endings are kept in local storage on this device. A partial puzzle resets on reload. If browser storage is blocked the game works for the current session.

### A route check you can break

The [route explorer](docs/routes.html) reads the same [scene graph](story.mjs) as the game. Pick a route, then choose **Disconnect ending I**. The checker walks a temporary copy and flags the unreachable scene. Restore the link to recover all six routes. The player's save is never edited by this page.

The tests exercise every path in both directions, validate the inventory, detect cycles, broken references and dead ends, and check every story entry in two languages. They enumerate all 125 hammer settings and all 27 ordered plate triples, including repeats. Both mechanisms have one solution. The [Playwright run](tests/browser.py) plays the six routes, checks incorrect answers, reloads and tests a damaged save.

### Run locally

Use Node.js 20+ for the logic tests. From the repository root, serve the site with Python 3.10+.

```sh
node --test tests/routes.test.mjs
python -m http.server 8000 --bind 127.0.0.1
```

Open [the local site](http://127.0.0.1:8000/). For an optional browser run, use a second terminal and a fresh Python environment.

```sh
python -m pip install playwright
python -m playwright install chromium firefox webkit
python tests/browser.py
```

## 中文说明

[在线试玩《雾港末班船》](https://samuelnnorto-crypto.github.io/branchquest/) · [路线检查，含剧透](https://samuelnnorto-crypto.github.io/branchquest/docs/routes.html)

午夜前，售票窗下塞进来一封信。回信地址是十八年前沉入水底的零号码头。天亮之前，你要决定把一口钟带去哪里。

可以先去灯塔，也可以先去钟铺。只拿一件物品就出海，或走完两处再决定。游戏没有倒计时，答错可以重试。点击场景标记或文字选项即可推进，也支持键盘操作。

- 共 12 个场景、2 种机关、6 条通关路径和 4 个可收集结局。
- 解谜途中可以切换中文与英文、撤销选择或保留已解锁结局重新开始。
- 港湾由原创 SVG 图形绘制。支持减少动态效果和可选的合成海浪声。
- 已完成的选择和已发现的结局保存在当前浏览器。刷新会重置尚未完成的机关。浏览器禁用存储时，本次会话仍可游玩。

### 故意断开一条路线

路线检查页直接读取游戏的场景数据。选中任意路径，点击「断开结局一」，检查器会在副本中移除一条选择，定位无法到达的结局。恢复后可再次检查全部路径。这个页面不会改变玩家存档。

测试会正向通关并回退全部路径，核对背包、双语文本和存档，检测断链、死路和循环。两种机关分别枚举 125 种钟锤设置和 27 种含重复符号的玻璃排列，正确解各有一个。上方命令可启动本地服务并复跑 Chromium、Firefox 和 WebKit 测试。

---

Original independent game, created and tested with Codex assistance. [Font licenses](fonts/). No external art packs, audio tracks or network services are required to play after loading.

原创独立游戏示例，使用 Codex 辅助创作和测试。字体授权见 fonts 目录。
