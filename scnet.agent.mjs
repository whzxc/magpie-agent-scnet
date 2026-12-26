// SPDX-License-Identifier: MIT
const dir = "~/.sclaw/agent";
const provider = "magpie-gateway";

export const agent = {
  id: "scnet",
  name: "SCNet",
  icon: "data:image/png;base64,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",
  dir,
  config: dir + "/models.json",
  startup: {
    config: dir + "/settings.json",
    model: "defaultModel",
    keys: { defaultProvider: provider },
  },
  website: "https://www.scnet.cn/",
  description: "Use Magpie models and routing groups in SCNet Client.",
  descriptions: { zh: "在计算服务客户端使用 Magpie 的模型和路由组。" },
  notice: "请完全退出并重新打开计算服务客户端，在新任务中使用所选模型。",
};

function toModel(m) {
  const item = {
    id: m.id,
    name: m.name || m.id,
    input: m.images ? ["text", "image"] : ["text"],
  };
  if (m.context > 0) item.contextWindow = m.context;
  if (m.output > 0) item.maxTokens = Math.min(m.output, item.contextWindow || m.output);
  const levels = ["off", "minimal", "low", "medium", "high", "xhigh", "max"];
  const efforts = m.efforts || [];
  if (levels.some(level => level !== "off" && efforts.includes(level))) {
    item.reasoning = true;
    item.thinkingLevelMap = {};
    for (const level of levels) {
      item.thinkingLevelMap[level] = efforts.includes(level) ? level : null;
    }
  }
  return item;
}

export function connect({ gateway, models, model }) {
  // SCNet keeps credentials in a separate store. Never embed a key in a URL or models.json.
  if (!/^https?:\/\/(127\.0\.0\.1|localhost|\[::1\])(:\d+)?$/.test(gateway.url) ||
      gateway.key !== "magpie-" + agent.id) {
    throw new Error("仅支持无需密钥的本机 Magpie 网关。启用密钥校验时，请在客户端手动添加自定义提供商。");
  }
  const catalog = (models || []).map(toModel);
  const visibleModelIds = catalog.map(m => m.id);
  // Magpie can hide a model without disabling it. SCNet still needs the startup model registered.
  if (model && model.id && !visibleModelIds.includes(model.id)) {
    catalog.push(toModel(model));
  }
  // The agent path identifies SCNet in usage and routing even with SCNet's local placeholder token.
  return {
    ["providers." + provider]: {
      name: "Magpie",
      baseUrl: gateway.url + "/agent/" + agent.id + "/v1",
      api: "openai-completions",
      authMode: "none",
      modelListMode: "manual",
      models: catalog,
      visibleModelIds,
    },
  };
}
