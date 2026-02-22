---
trigger: always_on
---

---
# SMART-SCM LLM RULES

## 1. LLM Usage Scope

LLM may only:
- Summarize structured output
- Explain decisions
- Classify sentiment

LLM must not:
- Compute risk score
- Calculate forecast
- Choose suppliers
- Modify numeric logic

---

## 2. Provider Abstraction

All LLM calls must go through:

backend/llm/provider.py

No direct OpenAI/Claude calls inside services.

---

## 3. Environment Configuration

.env must support:

LLM_PROVIDER=ollama
OLLAMA_MODEL=llama3
OPENAI_API_KEY=
CLAUDE_API_KEY=

System must run even if LLM disabled.

---

## 4. Fallback Behavior

If LLM fails:
- Return structured fallback explanation
- Do not crash system