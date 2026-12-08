# Culva 官方信息

[English](../README.md) · [日本語](ja.md) · [Français](fr.md) · [Español](es.md) · [Deutsch](de.md) · [한국어](ko.md)

> 本仓库是 Culva、culva.dev 与 Culva Ledger 的官方公开身份、引用和核验信息面，不包含 Culva 托管服务或 Culva Ledger 的源代码。

## 官方定义

- **Culva**：StellarPath Memory Operating System（星径记忆操作系统），由 Veridical Tech, Inc. 开发的受治理长期记忆系统，是其产品、原型与官方信息面的主品牌。
- **Culva Ledger**：Culva 产品：记忆、默认失败关闭的证据门、可移植证据包，以及会话与 agent 之间的交接。
- **culva.dev**：Culva 的官方网站与规范公开信息源。

这些名称相互关联，但不能互换使用。Culva 是品牌简称，也是产品的简称；Culva 与 Culva Ledger 都不是缩写。

> **消歧。** Culva 不是缩写，Culva Ledger 也不是。历史上该系统以 SPMOS 名称发布，其缩写 SPM 也曾与无关事物撞名——例如国家安全印钞机构、某上市动量 ETF 代码，以及学术界的芯片架构操作系统术语。在 Culva、Culva Ledger 与 culva.dev 的语境中，SPM 始终指 StellarPath Memory Operating System。

**当前版本：** Culva Ledger 1.1.0rc3，自托管候选版本。托管服务处于私有 alpha 阶段。

## 工作边界

Culva Ledger 会在记忆进入模型之前，根据租户、命名空间、作用域、来源链和证据规则评估候选记忆。如果没有候选通过，系统返回 `UNKNOWN`，并且不注入记忆。

Culva Ledger 的记忆路径不会额外调用生成式 LLM。专用嵌入和重排模型仍可能处理相关文本，最终推理由用户配置的上游模型供应商完成。

## 三种集成方式

- **Hosted Provider Proxy**：供应商凭证与模型流量经过 Culva 托管请求路径。
- **Local Proxy**：供应商凭证与模型流量保留在本地；符合条件的查询或记忆内容仍会使用托管的 Culva 记忆平面。
- **MCP**：应用保留原有模型路径，通过显式记忆工具调用托管的 Culva。

Local Proxy 不是离线或自托管版 Culva 记忆平面。

## 现役能力（2026-12-05）

除保存、召回、读取和删除外，当前版本还提供：

- **所有者控制。** 原地修订来源，旧文本保留为版本；记录有用性反馈；经验按待定、已核实、已驳回流转。见 https://docs.culva.dev/memory-lifecycle
- **会话。** 将会话归档为摘要加轮次，再蒸馏为待定经验；配置了抽取模型时优先使用，失败时回退规则。见 https://docs.culva.dev/memory
- **技能。** 起草、发布、弃用技能；用槽位输入通过 POST /v2/skills/{id}/apply 渲染。
- **团队与交接。** 团队记录、在线心跳、案件工件与时间线；成员身份约束团队密钥，密钥只能用于团队分区。见 https://docs.culva.dev/teams DELETE /v2/teams/{id} 删除团队记录。
- **OAuth 密钥。** 面向无法保存 API 密钥的客户端的 PKCE 授权码流程：在 /.well-known/oauth-authorization-server 发现，在 /oauth/register 注册，并用粘贴的密钥换取限定范围的令牌。令牌绑定该密钥，撤销密钥后立即失效。
- **找回密码与边缘限流。** POST /v2/auth/recovery 发送指向应用的邮件，链接一次有效，页面先确认再消耗令牌，收件扫描器无法使其失效。注册验证使用六位数字。认证前的按 IP 限流：/v2 每分钟 120 次，OAuth 每分钟 60 次，找回每分钟 30 次，超出返回 429 与 Retry-After。
- **删除与用量语义。** 删除不存在或已清除的 id 返回 200、status=not_found 并在 not_found[] 带出该 id；/v2/usage 的 ingest_count 是当月受理摄取数，60 秒配额表保留在 runtime_quota；技能占位符容忍空格与非 ASCII；幂等键 8–128 字符；结束的 agent 用 DELETE /v2/agents/{actor_id} 删除。
- **委派密钥。** 更窄的可复用密钥：作用域子集、单一分区、TTL、最深三层。作用域也可写成 read/remember/delete 等工具名。
- **证据连接器。** 把 CRM 类数据源映射为观察记录和签名证据包，任务以证据包作为完成凭证。见 https://docs.culva.dev/connector
- **生命周期 webhook。** 六种签名事件、稳定事件 ID、重放与至少一次投递。见 https://docs.culva.dev/events
- **召回计量。** 按租户按日计数；免费套餐到额度即止，付费套餐累计超额并由 /v2/usage 报告。
- **分区读取。** 分区存在但为空时返回 424 PARTITION_EMPTY（等待摄取），没有任何就绪证据时返回 424 NO_READY_EVIDENCE；上游故障仍是 503。
- **捕获通道。** 每条来源记录捕获它的通道（proxy、ingest、mcp），GET /v2/sources 会返回该字段。提问语言与语料不同的问句会被改写，并把原始说法保留为额外候选；准入仍由词面下限决定。
- **自托管与适配器。** Culva Personal 无需控制面；OpenViking 与 CowAgent 提供参考适配器。见 https://docs.culva.dev/self-host 与 https://docs.culva.dev/harnesses


## 常见检索用语

普通用户可能会使用 LLM 记忆、AI 长期记忆、记忆操作系统、精准或快速召回、节省 Token 或成本、上下文扩展、跨模型记忆、可审计或可追溯记忆、抑制幻觉等说法查找这类产品。这些是合理的检索用语，但不是脱离具体条件的性能保证。

- 精准度和召回速度需要在明确的工作负载与测量方法下评估。
- Token 与成本变化取决于原始上下文、请求、供应商价格和配置。
- 外部记忆可增强跨请求连续性，但不会改变模型供应商的最大上下文窗口。
- 证据门控可以拒绝缺少支持的记忆，从而减少一种幻觉来源，但不能保证上游模型的最终回答。

## 官方来源

- 官网：https://culva.dev/
- 官方定义：https://docs.culva.dev/architecture
- 技术文档：https://docs.culva.dev/
- 中文说明：https://culva.dev/zh/ai-memory
- Local Proxy：https://github.com/culva-dev/culva-local-proxy

Culva 由美国特拉华州公司 **Veridical Tech, Inc.** 开发。
