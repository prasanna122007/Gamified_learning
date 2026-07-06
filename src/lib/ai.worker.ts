import { pipeline, env } from '@xenova/transformers';

// Important: Configure Transformers.js to not use remote models when truly offline,
// but for the first load it needs to fetch them and store in brower cache.
env.allowLocalModels = false; // We use remote for initial download

// We will use a lightweight text-generation model
class PipelineSingleton {
    static instance: any = null;

    static async getInstance(progressCallback: (progress: any) => void) {
        if (this.instance === null) {
            // Using a very small model suitable for browser: Xenova/TinyLlama-1.1B-Chat-v1.0 or similar
            // For demonstration and speed, we use a smaller text2text-generation model
            this.instance = await pipeline('text2text-generation', 'Xenova/LaMini-Flan-T5-783M', {
                progress_callback: progressCallback
            });
        }
        return this.instance;
    }
}

// Web Worker Interface
self.addEventListener('message', async (event) => {
    const { action, text, context } = event.data;

    if (action === 'generate_hint') {
        try {
            // Notify starting
            self.postMessage({ status: 'loading', message: 'Loading AI model...' });

            const generator = await PipelineSingleton.getInstance((progress) => {
                self.postMessage({ status: 'progress', progress });
            });

            self.postMessage({ status: 'generating', message: 'Generating hint...' });

            const prompt = `Student needs a hint for this question: "${text}". Context: "${context}". Provide a short, encouraging hint without giving the direct answer.`;

            const result = await generator(prompt, {
                max_new_tokens: 50,
                temperature: 0.7,
            });

            self.postMessage({
                status: 'complete',
                result: result[0].generated_text
            });

        } catch (error: any) {
            self.postMessage({ status: 'error', error: error.message });
        }
    }
});
