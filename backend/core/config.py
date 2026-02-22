from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    LLM_PROVIDER: str = "ollama"
    OLLAMA_MODEL: str = "llama3"
    OPENAI_API_KEY: str = ""
    CLAUDE_API_KEY: str = ""

    class Config:
        env_file = ".env"

settings = Settings()
