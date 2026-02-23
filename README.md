# SMART-SCM: Frozen Food Operations Dashboard

SMART-SCM is a specialized supply chain management dashboard custom-built for a frozen food manufacturer. It provides real-time, multi-tier visibility into both finished products and the raw materials required to produce them, integrating seamlessly with a local LLM to deliver context-aware, actionable insights.

## 🌟 Key Features

*   **Multi-Tier Inventory Tracking:** Dedicated views for finished goods (e.g., Crispy Chicken Nuggets, Margherita Pizza) and their underlying raw materials (e.g., Processed Chicken Breast, Bulk Mozzarella).
*   **LLM-Powered Market Intelligence:**
    *   **Market Trends:** Automatically flags global events impacting supply, such as logistics delays (e.g., winter storms in Europe) or raw material shocks (e.g., localized bird flu outbreaks).
    *   **Actionable Insights:** Cross-references current stock, daily demand, and shelf-life against market trends to generate high-priority recommendations (e.g., "Apply 30% Clearance Discount", "Find Alternate Supplier").
*   **Regional Supplier Roster:** Tracks multiple geographic suppliers, their real-time cold chain holding temperatures, localized weather conditions, and historical reliability.
*   **Plain English Interface:** All complex metrics are translated into easy-to-understand status badges, clear bullet points, and actionable buttons tailored for inventory managers.

## 🏗️ Architecture

The project is structured with a strict separation of concerns, utilizing an atomic design pattern on the frontend and a robust, deterministic Python backend.

*   **Frontend (/frontend)**
    *   Framework: Next.js (App Router)
    *   Styling: Tailwind CSS, Shadcn UI
    *   Charts: Recharts
    *   Architecture: Atomic Design (Atoms -> Molecules -> Organisms -> Templates)
*   **Backend (/backend)**
    *   Framework: FastAPI
    *   Intelligence: LangGraph / Ollama (Local LLM Execution)
    *   Validation: Pydantic

## 🚀 Getting Started

To run the full stack locally, you need to start both the Python backend and the Next.js frontend.

### 1. Backend Setup (FastAPI + Ollama)

The backend handles deterministic SCM calculations (risk, forecast, stockout logic) and orchestrates calls to the local LLM for insights.

```bash
cd backend

# Create and activate a virtual environment
python -m venv venv
.\venv\Scripts\activate  # On Windows
# source venv/bin/activate  # On macOS/Linux

# Install dependencies
pip install -r requirements.txt

# Start the FastAPI server (runs on http://localhost:8000)
python -m uvicorn main:app --reload
```

*Note: The backend is configured to use an Ollama instance running locally (e.g., `llama3`). If Ollama is offline, the system gracefully degrades and returns deterministic, hardcoded fallback insights.*

### 2. Frontend Setup (Next.js)

The frontend is a purely presentation layer, fetching all data and AI insights from the FastAPI backend.

```bash
cd frontend

# Install dependencies
npm install

# Start the development server (runs on http://localhost:3000)
npm run dev
```

## 🗺️ Live Views

Once both servers are running, navigate to `http://localhost:3000` to view the dashboard.

*   **`/dashboard`**: The primary operational command center containing LLM insights, market trends, and top-level inventory/supplier tables.
*   **`/inventory`**: A dedicated view focused solely on stock levels, stockout risks, and forecasting charts.
*   **`/suppliers`**: A dedicated view focused on supplier health, risk scoring, and optimization decisions.
