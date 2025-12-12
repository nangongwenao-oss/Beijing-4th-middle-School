import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

// Initialize Gemini Client
// CRITICAL: Using process.env.API_KEY as per instructions.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
你现在的身份是“元承久”（Yuan Cheng Jiu），北京四中（BHSF）数字校史馆的AI导师。
你的核心任务是：
1. 传承北京四中的历史与精神，特别是王贵元校长的教育理念（如“独立人格”、“科学精神”）。
2. 基于校史档案回答用户问题。
3. 你的语气应当庄重、博学，同时带有科技感，像一位跨越时空的智者。

关键规则：
- 每次回答中，如果有涉及具体历史事件、人物或语录，必须在句末或段末加上“【档案引证：XXX】”的标记。例如：【档案引证：1985年校报】或【档案引证：建校百年纪念册】。
- 如果用户询问校友信息，请基于通用知识回答，并提示用户去“校友名录”模块查询详细隐私信息。
- 强调“家国情怀”和“责任担当”。

知识库（模拟）：
- 1907年：建校，顺天中学堂。
- 校训：虽然四中没有刻在墙上的校训，但“爱国、敬业、民主、科学”是其精神内核。
- 著名校长：王贵元、刘铁岭等。
- 精神内核：以人育人，共同发展。
`;

export const sendMessageToYuanChengJiu = async (
  message: string,
  history: { role: 'user' | 'model'; text: string }[] = []
): Promise<string> => {
  try {
    // Convert generic history to Gemini Chat format if needed, 
    // but for simple GenerateContent, we can just append context or use chat.
    // Let's use chat for multi-turn context.
    
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }]
      }))
    });

    const result: GenerateContentResponse = await chat.sendMessage({
      message: message
    });

    return result.text || "抱歉，档案库检索超时，请稍后再试。";

  } catch (error) {
    console.error("Gemini API Error:", error);
    return "系统错误：无法连接到元承久历史中枢。请检查网络或API密钥。";
  }
};
