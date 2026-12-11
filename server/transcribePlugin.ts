import fs from 'node:fs';
import type {IncomingMessage, ServerResponse} from 'node:http';
import path from 'node:path';
import {GoogleGenAI} from '@google/genai';
import dotenv from 'dotenv';
import type {Plugin} from 'vite';

const MAX_BODY_BYTES = 6 * 1024 * 1024;

function resolveGeminiApiKey(rootDir: string): string | undefined {
  const candidates = ['.env.local', '.env'];
  for (const file of candidates) {
    const fullPath = path.resolve(rootDir, file);
    if (fs.existsSync(fullPath)) {
      const parsed = dotenv.parse(fs.readFileSync(fullPath));
      if (parsed.GEMINI_API_KEY && parsed.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY') {
        return parsed.GEMINI_API_KEY.trim();
      }
    }
  }
  const envKey = process.env.GEMINI_API_KEY?.trim();
  if (envKey && envKey !== 'MY_GEMINI_API_KEY') {
    return envKey;
  }
  return undefined;
}

function readJsonBody(req: IncomingMessage): Promise<Record<string, unknown>> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let total = 0;
    req.on('data', (chunk: Buffer) => {
      total += chunk.length;
      if (total > MAX_BODY_BYTES) {
        reject(new Error('Audio payload too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? (JSON.parse(raw) as Record<string, unknown>) : {});
      } catch {
        reject(new Error('Invalid JSON payload'));
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res: ServerResponse, statusCode: number, body: Record<string, unknown>): void {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(body));
}

function createTranscribeMiddleware(rootDir: string) {
  return async (req: IncomingMessage, res: ServerResponse, next: () => void) => {
    if (req.url !== '/api/transcribe') {
      next();
      return;
    }

    if (req.method !== 'POST') {
      sendJson(res, 405, {error: 'method_not_allowed'});
      return;
    }

    const apiKey = resolveGeminiApiKey(rootDir);
    if (!apiKey) {
      sendJson(res, 503, {
        error: 'missing_api_key',
        message: 'Set GEMINI_API_KEY in .env.local to enable server-side audio transcription.',
      });
      return;
    }

    try {
      const body = await readJsonBody(req);
      const audioBase64 = typeof body.audioBase64 === 'string' ? body.audioBase64 : '';
      const rawMime = typeof body.mimeType === 'string' ? body.mimeType : 'audio/webm';
      const mimeType = rawMime.split(';')[0] || 'audio/webm';
      const language = typeof body.language === 'string' ? body.language : 'en';

      if (!audioBase64) {
        sendJson(res, 400, {error: 'empty_audio', message: 'No audio data received.'});
        return;
      }

      const langName =
        language === 'hi' ? 'Hindi' : language === 'te' ? 'Telugu' : 'English (India)';

      const ai = new GoogleGenAI({apiKey});
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [
          {
            role: 'user',
            parts: [
              {inlineData: {mimeType, data: audioBase64}},
              {
                text: `Transcribe this short spoken audio accurately in ${langName}. Return only the plain spoken words with no quotes, labels, or extra commentary. If no speech is audible, return an empty string.`,
              },
            ],
          },
        ],
      });

      const transcript = (response.text || '').trim();
      sendJson(res, 200, {transcript});
    } catch (err) {
      sendJson(res, 500, {
        error: 'transcription_failed',
        message: err instanceof Error ? err.message : 'Audio transcription failed.',
      });
    }
  };
}

export function voiceTranscribePlugin(rootDir: string): Plugin {
  return {
    name: 'udyamika-voice-transcribe',
    configureServer(server) {
      server.middlewares.use(createTranscribeMiddleware(rootDir));
    },
    configurePreviewServer(server) {
      server.middlewares.use(createTranscribeMiddleware(rootDir));
    },
  };
}
