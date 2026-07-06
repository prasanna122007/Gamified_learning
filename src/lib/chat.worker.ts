import { pipeline, env } from '@xenova/transformers';

env.allowLocalModels = false;

class ChatPipeline {
  static instance = null;

  static async getInstance(progressCallback) {
    if (this.instance === null) {
      this.instance = await pipeline('text2text-generation', 'Xenova/LaMini-Flan-T5-783M', {
        progress_callback: progressCallback
      });
    }
    return this.instance;
  }
}

self.addEventListener('message', async (event) => {
  const { action, text } = event.data;

  if (action === 'chat') {
    try {
      self.postMessage({ status: 'loading', message: 'Loading AI model...' });

      const generator = await ChatPipeline.getInstance((progress) => {
        self.postMessage({ status: 'progress', progress });
      });

      self.postMessage({ status: 'generating', message: 'Generating response...' });

      const prompt = `Answer this question helpfully and concisely: ${text}`;

      const result = await generator(prompt, {
        max_new_tokens: 100,
        temperature: 0.7,
      });

      self.postMessage({
        status: 'complete',
        result: result[0].generated_text
      });

    } catch (error) {
      self.postMessage({ status: 'error', error: error.message });
    }
  }
});
