// SPDX-License-Identifier: MIT
const dev = false;
const dir = dev ? "~/.scnet-dev/agent" : "~/.sclaw/agent";
const provider = "magpie-gateway";

export const agent = {
  id: dev ? "scnet-dev" : "scnet",
  name: dev ? "SCNet Dev" : "SCNet",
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
