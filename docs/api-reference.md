# Vercel Edge Image API 使用文档

## 概述

Vercel Edge Image 是基于 [photon-rs](https://docs.rs/photon-rs/latest/photon_rs/) 构建的高性能图片处理服务，通过 Vercel Edge 提供快速、可靠的图片处理能力。

## API 基础格式

```
https://img.gzsoon.com/?url={编码后的图片地址}&action={操作}&format={输出格式}
```

### 参数说明

| 参数 | 必填 | 说明 |
|------|------|------|
| url | 是 | 编码后的图片地址（URL Encoding） |
| action | 否 | 图片操作，多个操作用 `\|` 分隔 |
| format | 否 | 输出格式，默认 webp |

## 操作参数格式

```
操作名!参数1,参数2,参数3
```

示例：
- `resize!800,600` - 调整大小为 800x600
- `rotate!90` - 旋转90度
- `filter!obsidian` - 应用 obsidian 滤镜

## 支持的输入格式

- PNG
- JPEG/JPG
- BMP
- ICO
- TIFF

## 支持的输出格式

- **webp** (默认)
- **jpg** / **jpeg**
- **png**

## 图片操作

### 1. 缩放 (resize)

调整图片大小。

**格式：**
```
resize!宽度,高度,采样方式
```

**参数：**
- 宽度：目标宽度（像素）
- 高度：目标高度（像素）
- 采样方式（可选）：
  - `1` - Nearest
  - `2` - Triangle (默认)
  - `3` - CatmullRom
  - `4` - Gaussian
  - `5` - Lanczos3

**示例：**
```
https://img.gzsoon.com/?url=...&action=resize!800,600
https://img.gzsoon.com/?url=...&action=resize!830,400,2
```

### 2. 旋转 (rotate)

旋转图片。

**格式：**
```
rotate!角度
```

**参数：**
- 角度：旋转角度（0-360度）

**示例：**
```
https://img.gzsoon.com/?url=...&action=rotate!90
https://img.gzsoon.com/?url=...&action=rotate!180
```

### 3. 剪裁 (crop)

剪裁图片的指定区域。

**格式：**
```
crop!x,y,宽度,高度
```

**参数：**
- x：起始点 x 坐标
- y：起始点 y 坐标
- 宽度：剪裁区域宽度
- 高度：剪裁区域高度

**示例：**
```
https://img.gzsoon.com/?url=...&action=crop!0,0,1000,1000
https://img.gzsoon.com/?url=...&action=crop!100,100,500,300
```

### 4. 水平翻转 (fliph)

水平翻转图片。

**格式：**
```
fliph
```

**示例：**
```
https://img.gzsoon.com/?url=...&action=fliph
```

### 5. 垂直翻转 (flipv)

垂直翻转图片。

**格式：**
```
flipv
```

**示例：**
```
https://img.gzsoon.com/?url=...&action=flipv
```

## 图片调整

### 1. 亮度 (brightness)

调整图片亮度。

**格式：**
```
brightness!值
```

**参数：**
- 值：亮度调整值（-255 到 255）

**示例：**
```
https://img.gzsoon.com/?url=...&action=brightness!50
https://img.gzsoon.com/?url=...&action=brightness!-30
```

### 2. 对比度 (contrast)

调整图片对比度。

**格式：**
```
contrast!值
```

**参数：**
- 值：对比度调整值（通常 0.0-2.0，1.0 为原始值）

**示例：**
```
https://img.gzsoon.com/?url=...&action=contrast!1.5
```

### 3. 饱和度 (saturation)

调整图片饱和度。

**格式：**
```
saturation!值
```

**参数：**
- 值：饱和度调整值（通常 0.0-2.0，1.0 为原始值）

**示例：**
```
https://img.gzsoon.com/?url=...&action=saturation!0.5
```

### 4. 色相 (hue_rotate)

旋转图片色相。

**格式：**
```
hue_rotate!角度
```

**参数：**
- 角度：色相旋转角度（0-360度）

**示例：**
```
https://img.gzsoon.com/?url=...&action=hue_rotate!180
```

## 滤镜效果

### 滤镜 (filter)

应用预设滤镜效果。

**格式：**
```
filter!滤镜名
```

**支持的滤镜列表：**

#### 单色效果
- `grayscale` - 灰度
- `sepia` - 复古/怀旧

#### 特殊滤镜
- `obsidian` - 黑曜石效果
- `chrono` - 时光效果
- `golden` - 金色效果
- `liquid` - 液态效果
- `perfume` - 香水效果
- `twenties` - 二十年代风格
- `rosegold` - 玫瑰金
- `rust` - 锈蚀效果
- `pastel_pink` - 粉彩粉
- `pastel_green` - 粉彩绿
- `pastel_blue` - 粉彩蓝
- `pastel_yellow` - 粉彩黄
- `pastel_purple` - 粉彩紫
- `screenshot` - 截图效果
- `cool` - 冷色调
- `warm` - 暖色调
- `drama` - 戏剧效果
- `fire` - 火焰效果
- `sky` - 天空效果
- `ocean` - 海洋效果
- `islands` - 岛屿效果
- `marine` - 海洋风格

**示例：**
```
https://img.gzsoon.com/?url=...&action=filter!obsidian
https://img.gzsoon.com/?url=...&action=filter!sepia
https://img.gzsoon.com/?url=...&action=filter!grayscale
```

## 特效操作

### 1. 模糊 (blur)

应用模糊效果。

**格式：**
```
blur!半径
```

**参数：**
- 半径：模糊半径

**示例：**
```
https://img.gzsoon.com/?url=...&action=blur!10
```

### 2. 锐化 (sharpen)

锐化图片。

**格式：**
```
sharpen
```

**示例：**
```
https://img.gzsoon.com/?url=...&action=sharpen
```

### 3. 浮雕 (emboss)

应用浮雕效果。

**格式：**
```
emboss
```

**示例：**
```
https://img.gzsoon.com/?url=...&action=emboss
```

### 4. 边缘检测 (edge_detection)

检测图片边缘。

**格式：**
```
edge_detection
```

**示例：**
```
https://img.gzsoon.com/?url=...&action=edge_detection
```

### 5. 反色 (invert)

反转图片颜色。

**格式：**
```
invert
```

**示例：**
```
https://img.gzsoon.com/?url=...&action=invert
```

## 水印操作

### 1. 图片水印 (watermark)

添加图片水印。

**格式：**
```
watermark!水印URL,x,y
```

**参数：**
- 水印URL：水印图片的URL地址（需编码）
- x：水印 x 坐标
- y：水印 y 坐标

**示例：**
```
https://img.gzsoon.com/?url=...&action=watermark!https%3A%2F%2Fexample.com%2Flogo.png,20,20
```

### 2. 文字水印 (draw_text)

添加文字水印。

**格式：**
```
draw_text!文字,x,y
```

**参数：**
- 文字：要添加的文字内容
- x：文字 x 坐标
- y：文字 y 坐标

**示例：**
```
https://img.gzsoon.com/?url=...&action=draw_text!miantiao.me,20,20
```

## 管道操作

管道操作允许在一个请求中执行多个操作，操作之间用 `|` 分隔，按顺序执行。

**格式：**
```
action=操作1!参数|操作2!参数|操作3!参数
```

### 示例

#### 缩放 + 旋转 + 文字水印
```
https://img.gzsoon.com/?url=...&action=resize!830,400,2|rotate!180|draw_text!miantiao.me,10,10
```

#### 缩放 + 图片水印
```
https://img.gzsoon.com/?url=...&action=resize!830,400,2|watermark!https%3A%2F%2Fexample.com%2Flogo.png,10,10
```

#### 剪裁 + 滤镜 + 格式转换
```
https://img.gzsoon.com/?url=...&action=crop!0,0,500,500|filter!sepia&format=png
```

#### 调整 + 滤镜组合
```
https://img.gzsoon.com/?url=...&action=brightness!20|contrast!1.2|filter!warm&format=jpg
```

## 通道操作

### 1. 调整红色通道 (alter_red_channel)

调整红色通道值。

**格式：**
```
alter_red_channel!值
```

**参数：**
- 值：调整值（-255 到 255）

### 2. 调整绿色通道 (alter_green_channel)

调整绿色通道值。

**格式：**
```
alter_green_channel!值
```

**参数：**
- 值：调整值（-255 到 255）

### 3. 调整蓝色通道 (alter_blue_channel)

调整蓝色通道值。

**格式：**
```
alter_blue_channel!值
```

**参数：**
- 值：调整值（-255 到 255）

## 完整示例

### 基础格式转换
```
# 转换为 webp 格式
https://img.gzsoon.com/?url=https%3A%2F%2Fexample.com%2Fimage.jpg&format=webp

# 转换为 jpg 格式
https://img.gzsoon.com/?url=https%3A%2F%2Fexample.com%2Fimage.png&format=jpg

# 转换为 png 格式
https://img.gzsoon.com/?url=https%3A%2F%2Fexample.com%2Fimage.jpg&format=png
```

### 图片处理
```
# 调整大小
https://img.gzsoon.com/?url=https%3A%2F%2Fexample.com%2Fimage.jpg&action=resize!800,600

# 旋转 90 度
https://img.gzsoon.com/?url=https%3A%2F%2Fexample.com%2Fimage.jpg&action=rotate!90

# 剪裁左上角 500x500 区域
https://img.gzsoon.com/?url=https%3A%2F%2Fexample.com%2Fimage.jpg&action=crop!0,0,500,500

# 应用灰度滤镜
https://img.gzsoon.com/?url=https%3A%2F%2Fexample.com%2Fimage.jpg&action=filter!grayscale

# 应用模糊效果
https://img.gzsoon.com/?url=https%3A%2F%2Fexample.com%2Fimage.jpg&action=blur!10
```

### 组合操作
```
# 缩放 + 灰度 + 格式转换
https://img.gzsoon.com/?url=https%3A%2F%2Fexample.com%2Fimage.jpg&action=resize!800,600|filter!grayscale&format=png

# 旋转 + 文字水印
https://img.gzsoon.com/?url=https%3A%2F%2Fexample.com%2Fimage.jpg&action=rotate!45|draw_text!Copyright,50,50

# 剪裁 + 调整亮度 + 滤镜
https://img.gzsoon.com/?url=https%3A%2F%2Fexample.com%2Fimage.jpg&action=crop!100,100,400,300|brightness!30|filter!warm
```

## 注意事项

1. **URL 编码**：图片 URL 必须进行 URL Encoding 编码
2. **管道操作顺序**：多个操作按从左到右的顺序依次执行
3. **默认格式**：未指定 format 参数时，默认输出 webp 格式
4. **异常处理**：如果处理失败，服务会返回原图（异常场景不缓存）
5. **白名单机制**：支持配置图片地址白名单，防止滥用
6. **性能建议**：建议配合 CDN 使用以提高访问速度

## 参考资源

- [Vercel Edge Image 源码](https://github.com/rocket-tsang/vercel-edge-image)
- [photon-rs 文档](https://docs.rs/photon-rs/latest/photon_rs/)
- [photon-rs 官方网站](https://silvia-odwyer.github.io/photon/)
- [使用教程](https://miantiao.me/posts/vercel-edge-image/)