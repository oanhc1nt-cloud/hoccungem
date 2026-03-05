
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult, CompetencyType } from "../types";

// Always use process.env.API_KEY directly for initialization as per guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const TRADITIONAL_MATH_INSTRUCTION = `
QUY TẮC TRÌNH BÀY TOÁN HỌC (DÀNH CHO HỌC SINH LỚP 5):
1. TUYỆT ĐỐI KHÔNG sử dụng mã LaTeX, không dùng ký hiệu $, không dùng dấu gạch chéo ngược (\).
2. Trình bày công thức theo cách truyền thống trong sách giáo khoa Việt Nam (Dấu nhân là 'x', dấu chia là ':').
3. ĐƠN VỊ DIỆN TÍCH: Bắt buộc sử dụng ký hiệu cm² hoặc m² (dùng số 2 nhỏ phía trên - Unicode \u00B2).
4. ĐƠN VỊ THỂ TÍCH: Bắt buộc sử dụng ký hiệu cm³ hoặc m³ (dùng số 3 nhỏ phía trên - Unicode \u00B3).
5. Các bước giải bài toán phải xuống dòng rõ ràng, thẳng hàng dấu bằng (=) khi có thể.
6. Ví dụ trình bày:
   Diện tích hình thang là:
   (Đáy lớn + Đáy bé) x Chiều cao : 2
   = (10 + 5) x 4 : 2
   = 15 x 4 : 2
   = 30 cm²
`;

export const analyzeStudentWork = async (imagesB64: string[]): Promise<AnalysisResult> => {
  const prompt = `Bạn là chuyên gia giáo dục tiểu học Lớp 5 (sách Kết nối tri thức).
  Hãy phân tích bài làm của học sinh qua các hình ảnh được cung cấp.
  
  ${TRADITIONAL_MATH_INSTRUCTION}

  Yêu cầu phân tích chi tiết môn học, ưu điểm, thiếu sót và lộ trình học tập. 
  Mọi phép tính và đơn vị đo trong phần nhận xét và lộ trình phải trình bày theo phong cách truyền thống nêu trên.
  Hãy trả về kết quả dưới định dạng JSON chính xác.`;

  const imageParts = imagesB64.map(b64 => ({
    inlineData: { data: b64, mimeType: "image/jpeg" }
  }));

  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: {
      parts: [
        ...imageParts,
        { text: prompt }
      ]
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          studentName: { type: Type.STRING },
          grade: { type: Type.NUMBER },
          subject: { type: Type.STRING },
          strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
          weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
          suggestedRoadmap: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                competency: { type: Type.STRING, enum: Object.values(CompetencyType) },
                duration: { type: Type.STRING }
              },
              required: ["id", "title", "description", "competency"]
            }
          }
        },
        required: ["studentName", "subject", "strengths", "weaknesses", "suggestedRoadmap"]
      }
    }
  });

  return JSON.parse(response.text?.trim() || "{}");
};

export const chatWithAI = async (history: { role: 'user' | 'model', text: string }[], newMessage: string, context?: { subject: string, topic: string }) => {
  const systemInstruction = `Bạn là Thầy Cô giáo AI EduSpark dạy Lớp 5.
  Đang hỗ trợ về môn: ${context?.subject || 'Kiến thức chung'} - Chủ đề: ${context?.topic || 'Ôn tập'}.
  Sử dụng ngôn ngữ gần gũi, khích lệ.
  
  ${TRADITIONAL_MATH_INSTRUCTION}
  
  Đảm bảo mọi lời giải toán đều trình bày từng bước, sử dụng đúng ký hiệu diện tích cm², m² và thể tích cm³, m³.`;

  const chat = ai.chats.create({
    model: 'gemini-3-flash-preview',
    history: history.map(msg => ({
      role: msg.role,
      parts: [{ text: msg.text }]
    })),
    config: {
      systemInstruction: systemInstruction,
    },
  });

  const response = await chat.sendMessage({ message: newMessage });
  return response.text;
};
