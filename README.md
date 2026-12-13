# OpenAI 兼容接口示例 · OpenAI-compatible examples

对照 cURL、Python、Node.js 的请求与响应，识别普通文本、流式片段和结束事件。

[打开工具](https://modb-api.github.io/openai-compatible-examples/) · [English](README.en.md) · [ModbAPI 模型和价格](https://modbapi.com/zh/?utm_source=github&utm_medium=referral&utm_campaign=openai-compatible-examples&utm_content=readme)

## 示例

选择 SSE 后，请求的 stream 为 true。样本事件中的 delta.content 分别是「缓」和「存」，合并为「缓存」；[DONE] 是结束标记。

## 使用方法

普通响应读取 choices[0].message.content。流式响应按事件拆分，不能直接对整段调用 JSON.parse。网络块边界不一定是事件边界。

下载仓库，直接打开 `index.html`，无需安装依赖或填写密钥。仅生成示例，外部执行 API 请求可能计费。

## 配套资源

[模型指南](https://modb-api.github.io/ai-model-guide/) · [GPT 兼容接口：Chat Completions 与 Responses 怎么迁移？](https://modb-api.github.io/ai-model-guide/guide-gpt-protocols.html) · [gpt-6.2-sol](https://modb-api.github.io/ai-model-guide/gpt-6.2-sol.html) · [gpt-6.3-astra](https://modb-api.github.io/ai-model-guide/gpt-6.3-astra.html) · [SSE 流式响应解析器 · LLM Stream Viewer](https://modb-api.github.io/llm-sse-viewer/) · [API 请求组装台](https://modb-api.github.io/ai-api-playground/)
