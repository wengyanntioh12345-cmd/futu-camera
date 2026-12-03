# 浮图相机

拍一张照片，AI 自动找出照片里的东西。点一下或圈一下，那个东西就会从照片里浮起来。跟着手机倾斜，你能从不同角度看到立体效果，原来的背景也会由 AI 补完整。

所有 AI 都在手机上运行，照片不会上传。

## 三种用法

| 版本 | 适合 | 怎么装 |
| --- | --- | --- |
| 网页版 | iPhone 和 Android 都能用，最快 | 用手机浏览器打开网址，然后「添加到主屏幕」 |
| Android App | Android 手机 | 下载 `futu-camera.apk` 并安装 |
| iPhone App | iPhone（需要 Mac） | 用 Xcode 打开项目，装到手机上 |

### 网页版

用手机打开 `https://<你的 GitHub 用户名>.github.io/<仓库名>/`：

- **iPhone（Safari）**：点「分享」，再点「添加到主屏幕」
- **Android（Chrome）**：点右上角菜单，再点「安装应用」或「添加到主屏幕」

从主屏幕打开时会直接进入相机。第一次打开要下载 AI 模型（30 到 50MB），之后可以离线使用。

### Android App

每次更新代码，GitHub 会自动打包一个新的 APK，放在仓库的 **Releases → 浮图相机 Android 安装包** 里。在手机上下载 `futu-camera.apk` 并打开安装。手机可能会要求你允许「安装未知来源的应用」。

这是测试用的安装包，可以直接安装使用。要上架 Google Play，还需要另外签名。

### iPhone App

苹果规定，原生 iPhone App 必须在 Mac 上用 Xcode 安装。

1. 在仓库的 **Actions → iPhone 项目 (Xcode)** 里打开最新一次运行，下载 `futu-camera-ios-xcode` 并解压。
2. 在 Mac 上用 Xcode 打开 `ios/App/App.xcodeproj`。
3. 在 **Signing & Capabilities** 里选择你的 Apple ID（Team）。
4. 用数据线连接 iPhone，选择你的手机，然后按 ▶ 运行。

用免费 Apple ID 装的 App 7 天后会失效，需要重新安装。加入 Apple 开发者计划（每年 99 美元）后可以长期使用，也可以上架 App Store。

## 技术说明

- 物体识别：SlimSAM（Segment Anything 的精简版），支持 GPU 加速（WebGPU）
- 背景补全：MI-GAN
- AI 运行环境：ONNX Runtime Web
- 原生外壳：Capacitor

模型来源：[Xenova/slimsam-77-uniform](https://huggingface.co/Xenova/slimsam-77-uniform)、[anyisalin/migan-onnx](https://huggingface.co/anyisalin/migan-onnx)（MI-GAN 由 Picsart AI Research 发布，体积已压缩）。
