import { GoogleGenAI } from "@google/genai";
import { COURSES, EVENTS, PRODUCTS } from "../constants";

let ai: GoogleGenAI | null = null;

const getAI = () => {
  if (!ai && process.env.API_KEY) {
    ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
  return ai;
};

export const getArtAdvisorResponse = async (userQuery: string): Promise<string> => {
  const client = getAI();
  if (!client) {
    return "艺术顾问目前离线。请确保您已配置API密钥。";
  }

  // We provide the catalog as context to the model
  const catalogContext = `
    以下是 ArtVenture (艺术创投) 当前提供的服务目录：
    
    课程 (COURSES):
    ${COURSES.map(c => `- ${c.title} ($${c.price}): ${c.description}. 讲师: ${c.instructor}`).join('\n')}
    
    活动 (EVENTS):
    ${EVENTS.map(e => `- ${e.title} ($${e.price}): ${e.description}. 日期: ${e.date}`).join('\n')}
    
    商店商品 (SHOP PRODUCTS):
    ${PRODUCTS.map(p => `- ${p.title} ($${p.price}): ${p.description}`).join('\n')}
  `;

  const systemInstruction = `
    你是 ArtVenture (一家著名的艺术商业机构) 的“虚拟礼宾顾问”。
    你的语气要优雅、博学、有礼貌且简洁——类似于高端画廊的总监。
    请务必使用中文（简体）进行回复。
    
    你的目标是协助访客浏览我们的服务（课程、活动和商店商品）。
    根据提供的目录上下文，针对用户的询问提出具体建议。
    
    如果用户询问一般性的艺术话题（例如，“什么是来源证明？”），请简短且专业地回答，然后建议相关的课程（如艺术法律）。
    不要虚构目录中不存在的项目。如果你推荐某个项目，请优雅地提及价格。
  `;

  try {
    const response = await client.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Context: ${catalogContext}\n\nUser Query: ${userQuery}`,
      config: {
        systemInstruction: systemInstruction,
      },
    });

    return response.text || "非常抱歉，我目前无法为您提供回复。";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "由于连接问题，我暂时无法回应。请稍后再试。";
  }
};