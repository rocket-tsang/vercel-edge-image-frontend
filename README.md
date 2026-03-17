# Vercel Edge Image Frontend

基于 Nuxt 3 构建的 Vercel Edge Image 前端应用，提供在线图片处理服务。

## 技术栈

- **Nuxt 3** - Vue 3 全栈框架
- **Tailwind CSS 3** - 原子化 CSS 框架
- **Element Plus** - Vue 3 UI 组件库
- **TypeScript** - 类型安全

## 功能特性

- 📤 **图片上传** - 支持本地文件上传或 URL 输入
- 🎨 **滤镜效果** - 灰度、反色、模糊、锐化、浮雕、复古等
- ⚙️ **图片调整** - 亮度、对比度、饱和度、色相等参数调整
- 📐 **图片操作** - 调整大小、旋转
- 🔄 **格式转换** - 支持 JPEG、PNG、WEBP 输出格式
- 🔗 **管道操作** - 支持多个操作按顺序执行
- 📥 **结果导出** - 下载处理后的图片或复制链接

## 支持的格式

### 输入格式
- PNG
- JPEG
- BMP
- ICO
- TIFF

### 输出格式
- JPEG
- PNG
- WEBP（默认）

## 快速开始

### 安装依赖

```bash
npm install
# 或
yarn install
# 或
pnpm install
```

### 开发模式

```bash
npm run dev
```

访问 http://localhost:3000

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

### 静态生成

```bash
npm run generate
```

## 项目结构

```
├── assets/          # 静态资源
│   └── css/         # 样式文件
├── components/      # Vue 组件
├── composables/     # 组合式函数
├── layouts/         # 布局组件
├── pages/           # 页面路由
├── plugins/         # Nuxt 插件
├── public/          # 公共静态文件
├── server/          # 服务端代码
├── types/           # TypeScript 类型定义
├── app.vue         # 根组件
├── nuxt.config.ts  # Nuxt 配置
└── tailwind.config.js # Tailwind 配置
```

## 后端服务

本项目依赖 [vercel-edge-image](https://github.com/rocket-tsang/vercel-edge-image) 后端服务。

## API 参考

图片处理 API 基础 URL: `https://vercel-edge-image.vercel.app`

### 图片处理

```
GET /image?url={imageUrl}&format={format}&pipeline={operations}
```

参数说明：
- `url`: 图片地址
- `format`: 输出格式（jpeg, png, webp）
- `pipeline`: 处理管道，多个操作用 `|` 分隔

### 示例

```
# 灰度效果
/image?url=...&format=webp&pipeline=grayscale

# 调整大小并旋转
/image?url=...&format=webp&pipeline=resize(width:800,height:600)|rotate(angle:90)

# 组合多个滤镜
/image?url=...&format=webp&pipeline=grayscale|blur(radius:10)|brightness(value:20)
```

## SEO 优化

本项目采用非 SPA 架构，支持服务端渲染（SSR）和静态生成，优化搜索引擎爬虫抓取。

## License

MIT