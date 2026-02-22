---
trigger: always_on
---

---
# SMART-SCM BACKEND RULES

## 1. Core Architecture

Backend stack:
- FastAPI
- SQLite
- LangGraph
- Deterministic services
- Pydantic schemas

Strict layering:

routes/ → services/ → data/
agents/ → services/
llm/ → isolated

No business logic in routes.
No DB logic in routes.
No LLM inside services performing numeric computation.

---

## 2. Deterministic Business Logic

The following must NEVER use LLM:
- Forecast calculations
- Risk score calculation
- Stockout detection
- Optimization decisions

All numeric formulas must be implemented in Python.

---

## 3. Risk Formula (Fixed)

risk_score =
    0.4 * (1 - on_time_rate)
  + 0.2 * weather_severity
  + 0.2 * news_sentiment_negative
  + 0.2 * port_congestion_index

Do not modify.

---

## 4. API Response Structure

All APIs must return:

{
  "status": "success",
  "data": {},
  "meta": {
    "timestamp": "",
    "version": "v1"
  }
}

Errors:

{
  "status": "error",
  "error_code": "",
  "details": ""
}

---

## 5. Folder Structure (Mandatory)

backend/
  main.py
  routes/
  services/
  agents/
  llm/
  schemas/
  data/
  tests/

---

## 6. Testing

Each service must have:
- Happy path test
- Missing field test
- Edge case test

---

## 7. No Hallucination Policy

If required input is missing:
Return structured error.
Do not infer values.
Do not fabricate data.