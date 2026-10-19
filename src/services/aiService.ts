import { AzureOpenAI } from 'openai';
import '@azure/openai/types';

// @azure/openai 2.x no longer ships OpenAIClient/AzureKeyCredential; it is a
// types-only companion to the official `openai` package, which provides the
// AzureOpenAI client used here.
class AzureAIService {
  private client: AzureOpenAI;
  private deployment: string;

  constructor() {
    const endpoint = import.meta.env.VITE_AZURE_OPENAI_ENDPOINT;
    const apiKey = import.meta.env.VITE_AZURE_OPENAI_KEY;
    this.deployment = import.meta.env.VITE_AZURE_OPENAI_DEPLOYMENT;

    this.client = new AzureOpenAI({
      endpoint,
      apiKey,
      deployment: this.deployment,
      apiVersion: '2024-10-21',
      // This service already ran in the browser with the previous client.
      dangerouslyAllowBrowser: true,
    });
  }

  async generateResponse(prompt: string) {
    try {
      const response = await this.client.chat.completions.create({
        model: this.deployment,
        messages: [{ role: 'user', content: prompt }],
      });

      return response.choices[0]?.message?.content ?? '';
    } catch (error) {
      console.error('Azure AI generation failed', error);
      throw error;
    }
  }
}

export default new AzureAIService();
