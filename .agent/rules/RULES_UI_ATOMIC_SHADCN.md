---
trigger: always_on
---

---
# SMART-SCM UI RULES

## 1. Stack

Frontend:
- Next.js (App Router)
- TailwindCSS
- Shadcn UI
- Recharts
- Atomic Design Pattern

No other UI library allowed.

---

## 2. Atomic Design Hierarchy

components/
  atoms/
  molecules/
  organisms/
  templates/

app/
  dashboard/
  inventory/
  suppliers/
  simulator/
  chat/

Atoms:
- Wrap Shadcn primitives only.
- No API calls.

Molecules:
- Combine atoms.
- No business logic.

Organisms:
- Fetch from services/api.ts.
- No numeric logic.

Templates:
- Layout only.

Pages:
- Use templates only.

---

## 3. No Business Logic in Frontend

Frontend must:
- Display backend data only.
- Not compute risk.
- Not compute forecast.
- Not perform optimization.

---

## 4. Styling

- Tailwind only.
- No inline styles.
- rounded-2xl
- shadow-sm
- Dark mode enabled.

---

## 5. Charts

- Use Recharts.
- Receive data via props.
- No hardcoded numbers.