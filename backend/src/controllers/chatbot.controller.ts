import { Request, Response } from 'express';
import { GeminiService } from '../services/gemini.service';

interface ChatbotRequestBody {
  message: string;
  lang?: 'fr' | 'en' | 'ar';
}

export class ChatbotController {
  static async handleMessage(req: Request, res: Response): Promise<void> {
    try {
      const { message, lang = 'fr' } = req.body as ChatbotRequestBody;

      if (!message || !String(message).trim()) {
        res.status(400).json({ code: 'INVALID_INPUT', message: 'Le message ne peut pas être vide.' });
        return;
      }

      const result = await GeminiService.generateReply(String(message).trim(), lang);

      res.json({
        reply: result.reply,
        suggestions: result.suggestions,
        link: result.link,
        timestamp: new Date().toISOString(),
      });
    } catch (err: any) {
      console.error('[ChatbotController Error]:', err);
      res.status(500).json({
        code: 'CHATBOT_ERROR',
        message: 'Impossible de traiter la demande.',
        reply: 'La plateforme Tunisia Invest vous permet d’explorer les opportunités d’investissement, les avantages fiscaux et d’échanger avec des experts certifiés.',
      });
    }
  }
}
