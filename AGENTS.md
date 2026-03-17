### 项目介绍
为项目 [https://github.com/rocket-tsang/vercel-edge-image](https://github.com/rocket-tsang/vercel-edge-image)
生成前端网页版本 ，可以可以用户上传图片或者提供互联网一张图片URL，通过vercel服务生成对应的图片。

### 实现功能
支持 PNG、JPEG、BMP、ICO、TIFF 格式图片处理
可输出 JPEG、PNG、WEBP 格式图片，默认输出 WEBP 格式图片
支持管道操作，可以执行多个操作
支持图片地址白名单，防滥用
异常降级，如果处理失败返回原图（异常场景不缓存）

### python图片处理功能
可以参考[https://docs.rs/photon-rs/latest/photon_rs/](https://docs.rs/photon-rs/latest/photon_rs/)

### 要求技术
    VUE3 + TAILWIND CSS3.x + Nuxt3 + ELEMENT PLUS组件
    非SPA程序，需要做SEO优化。

