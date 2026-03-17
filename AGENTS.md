# Vercel Edge Image Frontend

## 项目介绍
为 [vercel-edge-image](https://github.com/rocket-tsang/vercel-edge-image) 后端服务提供前端网页界面，用户可以上传图片或提供图片URL，通过 Vercel Edge 服务进行图片处理。

**后端 API 地址**: `https://img.gzsoon.com`

## 技术栈
- **框架**: Nuxt 3 + Vue 3
- **样式**: Tailwind CSS 3.x
- **UI 组件**: Element Plus
- **语言**: TypeScript
- **架构**: 非SPA，支持 SSR 和 SEO 优化

## 实现功能

### 图片输入
- 支持本地图片文件上传
- 支持互联网图片 URL 输入
- 支持输入格式：PNG、JPEG、BMP、ICO、TIFF

### 图片处理
#### 滤镜效果
- 灰度 (grayscale)
- 反色 (invert)
- 模糊 (blur)
- 锐化 (sharpen)
- 浮雕 (emboss)
- 复古 (sepia)

#### 图片调整
- 亮度 (brightness)
- 对比度 (contrast)
- 饱和度 (saturation)
- 色相 (hue)

#### 图片操作
- 调整大小 (resize)
- 旋转 (rotate)

### 输出格式
- JPEG
- PNG
- WEBP (默认)

### 管道操作
支持多个操作按顺序执行，一次性处理。

## API 参数格式

### 基础格式
```
https://img.gzsoon.com/?url={编码后的图片地址}&action={操作}&format={输出格式}
```

### 操作参数格式
```
操作名!参数1,参数2
```

### 示例
```
# 调整大小
https://img.gzsoon.com/?url=https%3A%2F%2Fexample.com%2Fimage.jpg&action=resize!800,600

# 灰度效果
https://img.gzsoon.com/?url=https%3A%2F%2Fexample.com%2Fimage.jpg&action=grayscale

# 多个操作组合
https://img.gzsoon.com/?url=https%3A%2F%2Fexample.com%2Fimage.jpg&action=resize!800,600,grayscale

# 指定输出格式
https://img.gzsoon.com/?url=https%3A%2F%2Fexample.com%2Fimage.jpg&action=resize!800,600&format=jpeg
```

## 项目结构
```
├── assets/css/          # 全局样式
├── components/          # Vue 组件
│   ├── ImageUploader.vue    # 图片上传组件
│   ├── ImageProcessor.vue   # 图片处理控制面板
│   └── ImagePreview.vue     # 结果预览组件
├── composables/         # 组合式函数
│   └── useImageProcessor.ts # 图片处理逻辑
├── layouts/             # 布局组件
├── pages/               # 页面路由
├── plugins/             # Nuxt 插件
│   └── element-plus.ts      # Element Plus 注册
├── public/              # 静态资源
├── server/              # 服务端代码
├── types/               # TypeScript 类型定义
│   └── image.ts             # 图片相关类型
├── app.vue              # 根组件
├── nuxt.config.ts       # Nuxt 配置
└── tailwind.config.js   # Tailwind 配置
```

## 开发命令

```bash
# 安装依赖
npm install

# 开发模式
npm run dev

# 构建生产版本
npm run build

# 预览生产版本
npm run preview

# 静态生成
npm run generate

# 代码检查
npm run lint

# 类型检查
npm run typecheck
```

## 参考资源
- [photon-rs 文档](https://docs.rs/photon-rs/latest/photon_rs/) - 图片处理库参考
- [vercel-edge-image 后端](https://github.com/rocket-tsang/vercel-edge-image) - 后端服务源码