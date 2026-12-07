---
title: "主页 3.3：Swiss Style"
category: "Nichijou"
type: "Post"
status: "Published"
tags: ["个人主页"]
date: "2026-12-07"
slug: "my-homepage-3-3"
summary: "这一次，我以「瑞士风格」为出发点重新设计了自己的主页。"
last_edited_time: "2026-12-07T07:49:00.000Z"
last_fetched_time: "2026-12-07T07:49:37.385Z"
page_id: "42fdc9c0-364a-80d8-ba75-eb7a0f4c7451"
icon: "🥇"
---

上个版本的更新日志：[主页 3.2](https://varzy.me/posts/my-homepage-3-2)。

这次的更新主要面向样式和风格。

如果硬要给上个版本的风格找一个设计理念，那应该是还原电纸书。我使用了 Noto Serif SC 这个衬线字体作为主力字体，并且 PC 和移动端的所有页面都采用了完全自上而下的流式布局，即希望所有的内容都能像自己写字一样一行行排下去。背景色则选用了我认为非常像 Kindle 屏幕的冷白灰色。

而这一次，我以「瑞士风格」为出发点重新设计了自己的主页。

![849fca9ff2d60020.png](https://cdn.varzy.me/public/2026/12/posts/42fdc9c0-364a-80d8-ba75-eb7a0f4c7451/849fca9ff2d60020.png)

## Swiss Style

瑞士风格 (Swiss Style)，又称国际主义平面设计风格 (International Typographic Style)，形成于 20 世纪四五十年代的瑞士，典型特征包括严谨的网格系统、无衬线字体、非对称布局、清晰的信息层级、克制的色彩与充足的留白，主张摒弃装饰，以最清晰高效的方式传递信息。

![4caec69194e1cc17.png](https://cdn.varzy.me/public/2026/12/posts/42fdc9c0-364a-80d8-ba75-eb7a0f4c7451/4caec69194e1cc17.png)

（援引自 [swiss-design.fun](http://swiss-design.fun/)）

## 文字

此前我使用 Noto Serif SC 作为网站的主字体，这是个非常好看又有点烂大街的字体，毕竟在网页上能选的简中字体本来就没多少，Noto 字体家族是最不出错的选择。

不过衬线字体在小字号下的阅读体验逊于无衬线字体，同样的颜色下，衬线字体也容易“发灰”。为此我不得不给需要强调的文字加粗，给需要大面积阅读的正文字号设置为 16px，日期等稍小一号的 label 最小也只能设置为 14px。这就导致在以文字内容占大头的本站，所有的元素多少沾点「傻大黑粗」。

> “衬线字体在小字号下的阅读体验逊于无衬线字体”仅来自于我自己的经验总结，并没有任何一个权威规范给出这样的结论。但如果你去问 AI，大概率也能得到类似的说法。我常看的一些使用衬线字体的网站的字号、字重也都普遍大于使用无衬线字体的网站。

而我一向更喜欢精致纤细的设计（正如同我喜欢的女孩子的类型）。于是在新版设计中，我将正文字体改回了无衬线字体，在苹果设备上优先使用苹方，其他设备上则会使用 Noto Sans SC。现在即使将正文字号从 16px 缩小到了 15px，可读性也不会下降。此前很多文字不得不依靠加粗才能明显区分谁更重要，如今也全部回归默认的 400 字重，只依靠字号就能明确区分内容的优先级。

同时，我将页面上绝大部分的文字样式做了统一，只留下了三种级别。需要大面积阅读的正文采用了 15px + 黑色，副标题、简介等采用 14px + 灰色，而按钮、小标题、日期等 label 形文字则采用 12px + 灰色 + 等宽字体 (IBM Plex Mono)。

![8292c2015ff599b8.png](https://cdn.varzy.me/public/2026/12/posts/42fdc9c0-364a-80d8-ba75-eb7a0f4c7451/8292c2015ff599b8.png)

如果算上 H1 和 H2 这样的标题，整个网页只用到了 5 种字号，2 种颜色，2 种字重。

## 颜色和留白

新版设计有了更多的留白。

首先就是页面的背景色变成了纯白色，暗色模式下则是 #111111。其次，大部分元素的间距都适当变大了，再加上正文字体缩小了 1px，页面看起来更放松了。

对于 [栏目](https://varzy.me/columns)、[书影音](https://varzy.me/taste) 这样具有小标题的页面，则改为了左右布局的排版，除了看起来更加横平竖直，页面的长度也适当缩短了，信息密度有所提升。

![ab17faab1b13a8a0.png](https://cdn.varzy.me/public/2026/12/posts/42fdc9c0-364a-80d8-ba75-eb7a0f4c7451/ab17faab1b13a8a0.png)

![87cfe9c8cd73ebdc.png](https://cdn.varzy.me/public/2026/12/posts/42fdc9c0-364a-80d8-ba75-eb7a0f4c7451/87cfe9c8cd73ebdc.png)

在改版伊始，我也尝试为这个项目引入一种「强调色」，用在链接的 hover 状态等场合，但后来我还是放弃了。归根到底，这并不是一个完全遵循瑞士风格的网站，我也没有引入常见的、具有强烈冲击力的大号字体。

如无必要，勿增实体。

## 使用 Monorepo 架构组织项目

在代码层面，本次还有一个重大改进就是使用 Monorepo 架构整合了 [no2tg2](https://github.com/varzy/no2tg2) 以及此前自用的一个图片压缩工具，目前分为四个子模块：

- `@zy/image-compression`: 负责压缩、HEIC 转码、EXIF 朝向和 Ultra HDR gain map 处理。
- `@zy/notion-images`: 调用 image-compression 处理 Notion 图片，上传至 R2 并回写 URL。网站同步脚本和 no2tg2 共用这套流程。
- `no2tg2`: 从 Notion 队列取下一篇待发布页面，发送到 Telegram 频道。
- `imgtiny`: 在电脑上离线使用的批量压缩脚本。

你可以在本项目源码的 [packages](https://github.com/varzy/homepage-next/tree/master/packages) 目录下找到它们。

## 参考网页

在本次改版中，我从以下网站或多或少地汲取了灵感。Thanks🙏~

- [KUNSTHAUS BASELLAND](https://kunsthausbaselland.ch/)
- [如恩设计](https://neriandhu.com/)
- [REPUBLIK](https://www.republik.ch/)
- [NONPLACE](https://nonplace.studio/)
- [石巻工房](https://ishinomaki-lab.org/)
- [Teenage Engineering](https://teenage.engineering/)
- [尚壹扬设计](https://www.signyandesign.com/)
