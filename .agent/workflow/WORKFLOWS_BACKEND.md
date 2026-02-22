---
# SMART-SCM BACKEND WORKFLOWS

## WORKFLOW: Initialize Backend

1. Create folder structure.
2. Setup FastAPI.
3. Setup SQLite.
4. Add health endpoint.
5. Add logging.

---

## WORKFLOW: Create Service

1. Create service file in services/.
2. Add deterministic logic.
3. Add Pydantic schema.
4. Add route.
5. Add tests.

---

## WORKFLOW: Implement LangGraph

1. Define state schema.
2. Create nodes.
3. Ensure no LLM math.
4. Connect services.
5. Return structured JSON.

---

## WORKFLOW: Add LLM Provider

1. Create BaseLLMProvider.
2. Create OllamaProvider.
3. Add provider selector.
4. Add env config.
5. Add fallback handling.