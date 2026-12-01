# 张青青 · AI剪辑师 作品集

冷黑灰蓝暗场风格的短视频作品集单页站点，纯静态，可直接部署到 GitHub Pages。

## 目录结构

```
.
├── index.html      # 页面结构
├── style.css       # 全部样式（配色、网格、弹层）
├── script.js       # 作品数据 + 渲染 + 筛选 + 播放弹层
├── covers/         # 封面图（work-01.jpg ~ work-06.jpg）
├── videos/         # 视频（work-01.mp4 ~ work-06.mp4）
└── README.md
```

## 一、本地预览

直接双击 `index.html` 用浏览器打开即可，无需启动服务。

> 若视频不播放，用本地服务器打开：`python3 -m http.server 8000`，然后访问 http://localhost:8000

## 二、改内容

打开 `script.js`，只改最上面的 `WORKS` 数组即可，一个作品一个对象：

```js
{
  title:    "作品标题",
  category: "ai",        // ai = AI创意短剧 | brand = 品牌种草 | other = 带货实拍
  duration: "01:07",     // 卡片右下角与简介里的时长
  role:     "编导 / 剪辑",
  cover:    "covers/work-01.jpg",
  video:    "videos/work-01.mp4",
  desc:     "一句话简介，弹层里显示"
}
```

新增作品时，把封面图放进 `covers/`、视频放进 `videos/`，再在数组里加一条。

## 三、部署到 GitHub Pages

1. 把 `covers/` 和 `videos/` 两个文件夹拖到仓库页面上传（网页上传单文件上限 25MB）。
2. 进仓库 **Settings → Pages**，Source 选 `Deploy from a branch`，Branch 选 `main` + `/ (root)`，保存。
3. 等 1–2 分钟，访问 `https://zqq-528.github.io/portfolio/`。

### 自定义域名（可选）

仓库根目录新增一个 `CNAME` 文件，内容只写域名（如 `zhangqingqing.com`），再到域名服务商添加 CNAME 解析指向 `zqq-528.github.io`。

## 四、视频体积建议

- 每条成片压到 720p、5–8MB 最稳，页面加载快、手机不吃流量
- 单文件超过 100MB GitHub 会直接拒收；超过 25MB 网页上传会失败，需要用 GitHub Desktop 或命令行
- 视频多起来后建议改放对象存储 / B站嵌入，仓库只留页面

## 五、设计说明

- 配色：底 `#0B0E11`、卡片 `#151A20`、主文字 `#E8EDF2`、强调 `#5B8FB9`
- 背景三层：顶部一束冷光 + 四角暗角 + 全站细噪点（SVG `feTurbulence` 实时生成，不依赖图片文件）
- 首屏冷光只在第一屏出现，向下滚动淡出
- 作品卡统一 9:16，封面加冷调叠色，统一不同出处的色温
