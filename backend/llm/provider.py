import requests
import json
from typing import Dict, Any
from core.config import settings
from core.logger import setup_logger

logger = setup_logger("llm_provider")

class BaseLLMProvider:
    def summarize(self, text: str) -> str:
        raise NotImplementedError
    
    def extract_sentiment(self, text: str) -> str:
        raise NotImplementedError
    
    def explain_decision(self, context: Dict[str, Any]) -> str:
        raise NotImplementedError

class FallbackProvider(BaseLLMProvider):
    def summarize(self, text: str) -> str:
        return "Fallback: LLM disabled or unreachable. Summary unavailable."
    
    def extract_sentiment(self, text: str) -> str:
        return "Fallback: LLM disabled or unreachable. Sentiment unavailable."
    
    def explain_decision(self, context: Dict[str, Any]) -> str:
        return "Fallback: LLM disabled or unreachable. Explanation unavailable."

class OllamaProvider(BaseLLMProvider):
    def __init__(self, model: str):
        self.model = model
        self.api_url = "http://localhost:11434/api/generate"
        self.fallback = FallbackProvider()

    def _generate(self, prompt: str) -> str:
        try:
            payload = {
                "model": self.model,
                "prompt": prompt,
                "stream": False
            }
            response = requests.post(self.api_url, json=payload, timeout=30)
            response.raise_for_status()
            return response.json().get("response", "").strip()
        except Exception as e:
            logger.error(f"Ollama request failed: {e}")
            return None

    def summarize(self, text: str) -> str:
        prompt = f"Summarize the following text concisely:\n\n{text}"
        result = self._generate(prompt)
        return result if result else self.fallback.summarize(text)
    
    def extract_sentiment(self, text: str) -> str:
        prompt = f"Classify the sentiment of the following text. Reply strictly with the word Positive, Negative, or Neutral and nothing else:\n\n{text}"
        result = self._generate(prompt)
        return result if result else self.fallback.extract_sentiment(text)
    
    def explain_decision(self, context: Dict[str, Any]) -> str:
        if "prompt" in context:
            # ExplanationAgent passes a fully structured prompt — use it directly
            prompt = context["prompt"]
        else:
            prompt = f"Explain the following optimization decision based on this context. Keep the explanation brief, clear, and business-focused:\n\n{json.dumps(context, indent=2)}"
        result = self._generate(prompt)
        return result if result else self.fallback.explain_decision(context)

def get_llm_provider() -> BaseLLMProvider:
    provider_name = settings.LLM_PROVIDER.lower()
    
    logger.info(f"Initializing LLM Provider: {provider_name}")
    
    if provider_name == "ollama":
        return OllamaProvider(model=settings.OLLAMA_MODEL)
    
    return FallbackProvider()
