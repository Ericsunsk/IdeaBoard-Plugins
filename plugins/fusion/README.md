# Fusion

Fusion 读取 Canvas 中有序的 2–4 张图片和可选文本连线。保存的 Prompt 优先于连线文本。配重跟随输入槽位，横纵坐标取 0 到 1，Canvas 保留切换前的 Blend stage width。插件通过 SDK 向宿主返回需要的模型能力和生成参数。Canvas 根据当前可用模型与报价收集用户确认。

## 构建与测试

在本目录使用 Node.js 22.15 以上版本执行。

```sh
npm install
npm run build
npm test
shasum -a 256 fusion.plugin.json
```

依赖固定为 `@ideaboard/sdk@0.2.0`。使用已经审核的 npm 候选包时，安装命令可改为 `npm install --no-save --package-lock=false --ignore-scripts /path/to/ideaboard-sdk-0.2.0.tgz`。

Fusion 在 `plugin.json` 和 `package.json` 独立版本化。标签 `fusion-v1.0.0` 对应版本 `1.0.0`。Fusion workflow 使用公开 npm SDK 构建和测试，校验标签与产物版本后发布节点包及 `SHA256SUMS`。
