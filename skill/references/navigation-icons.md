# 手账导航图标的画法

[逐层查看四枚图标](navigation-icons.html) · [对照原页眉](header.png) · [在图标库里查看全部导航图标](icon-library.html#导航)

这组图标来自 AI 公寓的 `NavDrawing`。四个独立的 SVG（可缩放矢量图形）按原图层顺序保存，可直接用作图片，也可以打开文件取出路径。跟随项目的栏目名和链接。要补画新图标，选下面轮廓最接近的一枚作对照。

| 导航与源文件 | 从后往前画 | 缩小后最该保留的特征 |
| --- | --- | --- |
| [首页 · 小屋](../assets/icons/home.svg) | 奶油色墙面 → 拱门 → 红屋顶 | 屋檐超出墙面，屋脊与拱门居中 |
| [作品库／作品集 · 打开的书](../assets/icons/library.svg) | 紫色封皮 → 纸页 → 书脊与字行 → 书签 | 对开的凹口、露出的下沿、右页书签 |
| [住户图鉴 · 拱门](../assets/icons/residents.svg) | 门框 → 门扇 → 门槛 → 门把 → 四芒星 | 两道同心拱线和压在门框上的星 |
| [本站说明 · 信封](../assets/icons/about.svg) | 圆角信封 → 折线 → 心形封蜡 | 横向信封，封蜡盖住折线交点 |

## 怎样让下一枚也像同一套

1. **先定剪影。** 用一个具体物件表达入口。把主体放在 32 × 32 坐标中，以横坐标 16 为中心。小屋宽、门高、信封扁，各自保留自然比例。把它与原来的图标按 25 像素并排，比较深色轮廓占的面积和重心。
2. **共用一支描边笔。** 根节点统一用深靛 `#393359`、线宽 `2.25`，线端和接缝都取 `round`。在 25 像素的显示尺寸下，外轮廓约 1.76 像素。让描边随画布缩放。书脊、书签和封蜡用 1.6–1.8，门把这种小圆点可细到 0.9。封口折线本身负责识别信封，仍用主线宽。
3. **大面浅，局部亮。** 纸页和墙体用偏暖的乳白，书皮或门扇用紫色，最小的识别点用珊瑚、金黄或粉色。先借同组图标的颜色，按主题微调。图标内部平涂，用遮挡和露边交代厚度。立体投影留给选中按钮的下沿。
4. **先大后小，最后盖缝。** 在 SVG 中后画的形状盖住先画的形状。屋顶搭住墙顶、书签顺着页边、封蜡压住折线。只选一个有辨识度的细节，观察它在实际尺寸下能否看清。细节糊在一起时，优先拉开间距或省去次要笔画。
5. **新图标试画。** 给「活动日历」画一张奶油色圆角纸，叠一条珊瑚色顶栏，顶边加两道深靛色圆头装订环。日期区用一颗金色四芒星表示活动日。缩到 20 像素，先看装订环能否和顶栏分开，再看星与纸边的间距。拿信封一起比较，调整纸张宽度和装订环高度。

## 按功能名设计图标

先用一句话写清用户正在对什么做什么，再选一件能认出的物件。把动作或状态画成一个小变化。用相同的深靛轮廓和颜色控制风格，让外形负责区分入口。

| 功能 | 主要图形 | 缩小时检查 |
| --- | --- | --- |
| [新建会话](../assets/icons/agent/chat/new-chat.svg)与[搜索会话](../assets/icons/agent/chat/search-chat.svg) | 同样有气泡，新建用加号，搜索用放大镜 | 气泡尾部、镜柄和加号要分得开 |
| [查找文件](../assets/icons/agent/run/find-file.svg)、[搜索内容](../assets/icons/agent/run/search-content.svg)与[联网搜索](../assets/icons/agent/web/web-search.svg) | 分别强调文件夹、文字行和地球 | 看剪影就能判断搜索范围 |
| [写入文件](../assets/icons/agent/run/write-file.svg)与[已保存的记忆](../assets/icons/agent/setup/memory-saved.svg) | 前者用软盘，后者用带装订环的记忆本 | 若两枚都用爱心软盘，换色仍容易误认 |
| [偏好设置](../assets/icons/agent/display/preferences.svg)与[共享登录](../assets/icons/agent/web/shared-login.svg) | 在深色滑轨或连线上再画一笔浅色内线 | 在深色背景上仍能看清连接关系 |

多人分组画时，先约定统一的画布和描边。合并后将各组放到一张图上，再用[图标库](icon-library.html#agent)切换浅色与深色底，复核 16、20、24 和 32 像素。先修剪影冲突和看不清的细线，再检查每个文件能否独立复用。

## 从零画一册书

下面的坐标按 32 × 32 画布书写。`M` 落笔，`L` 画斜线，`V` 画竖线，`Q` 通过一个控制点画弧线，`Z` 闭合形状。先搭好外框，让子路径继承统一的线端、接缝和描边色。

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"
     fill="none" stroke="#393359" stroke-width="2.25"
     stroke-linecap="round" stroke-linejoin="round">
  <!-- 封皮。左右两段弧线在 (16, 12) 汇合。 -->
  <path d="M2 8 Q10 7 16 12 Q22 7 30 8 V27 Q23 25 16 29 Q9 25 2 27 Z" fill="#9888ec" />
  <!-- 纸页。两侧各收进 2 格，上边抬高 3 格。 -->
  <path d="M4 5 Q12 5 16 9 Q21 5 28 5 V23 Q21 23 16 27 Q11 23 4 23 Z" fill="#fffaf0" />
  <!-- 书脊和左页的两行字。用 M 分开三笔。 -->
  <path d="M16 9 V26 M7.5 12 L12 13.1 M7.5 16.5 L11 17.5" fill="none" stroke-width="1.6" />
  <!-- 在右页压一枚书签，底部留 V 形缺口。 -->
  <path d="M20 6.6 Q23 5.3 25 5.2 V16.6 L22.5 14.6 L20 17 Z" fill="#ff947d" stroke-width="1.7" />
</svg>
```

试着只改纸页的下缘，观察紫色封皮露出多少。这个间距决定书的厚度。要画弧形门，复用 [拱门](../assets/icons/residents.svg) 的两条 `a` 圆弧，保持圆心相同，改半径即可。

## 放进导航

将用到的文件复制到目标项目的静态资源目录。下例假设它位于页面旁的 `icons/`。有文字的链接给图片留空替代文本，纯图标按钮在按钮上提供可访问名称。真正的导航根据当前路由设置 `aria-current="page"`。

```html
<a class="paper-link" href="#/library" aria-current="page">
  <img src="icons/library.svg" alt="" width="25" height="25">
  作品库
</a>
```

```css
.paper-link {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  min-height: 42px;
  padding-inline: 16px;
  border-radius: 15px;
  color: #302d4e;
  font-weight: 750;
  text-decoration: none;
}
.paper-link[aria-current="page"] {
  background: #5752d4;
  color: white;
  box-shadow: 0 3px .5px #393586;
}
.paper-link:focus-visible {
  outline: 2px solid #393359;
  outline-offset: 4px;
}
.paper-link img {
  flex: none;
  transform-origin: 50% 80%;
}
@media (prefers-reduced-motion: no-preference) {
  .paper-link img {
    transition: transform 260ms cubic-bezier(.18, .87, .29, 1);
  }
  .paper-link:is(:hover, :focus-visible) img {
    transform: rotate(-9deg) translateY(-1.5px);
  }
}
```

选中时切换按钮底色和文字色，保留图标原有的轮廓和填色。内联到 React 组件时，把属性名换成 `strokeWidth`、`strokeLinecap` 和 `strokeLinejoin`，给装饰性图形加 `aria-hidden="true"`。检查全局图标规则是否覆盖了根节点的深靛色或内部路径的填色。

最后对照暖白底和靛紫选中底，在 25、22、20、19 像素下看一遍。确认书签缺口、门框内缘、信封折线有留白，图标在悬浮时不会被裁切。空间不足时先收紧图文间距，仍然拥挤就保留完整文字，把图标隐藏。
