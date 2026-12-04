# System State & Memory

## Integrations
- Kimi WebBridge Daemon: `http://127.0.0.1:10086` (active)
- Yukti Tab: `235376887`
- Current URL: `https://yukti.mic.gov.in/team-lead/team-member/SVIyMDI2LTEwNTg1NjU`

## Submission State
- **Root Cause of previous 400 failure:** Backend database collation rejected non-ASCII characters (`₹` currency symbol, smart em-dashes `—`) and word limit overshoot (>100 words in Proposed Solution).
- **Resolution Applied:** Sanitized all fields to pure ASCII (`Rs. 50,000`, `Rs. 400`, standard `-` hyphens) and calibrated word counts strictly ≤99 words.
- **Submission Result:** HTTP 200 OK received from `https://yuktiapi.mic.gov.in/api/tl/submit-nic-repository-details`.
- **Alert Handled:** "Your data has been submitted successfully." accepted.
- **Current Stage:** Progressed to Step 2: Team Members (`https://yukti.mic.gov.in/team-lead/team-member/SVIyMDI2LTEwNTg1NjU`).

## Local Dev Auth & Runtime (2026-12-04)
- **Constraint:** 100% local execution; no external auth/ML providers.
- **Dev Seeding:** `server/seed-dev.js` (`npm run seed:dev` + auto-run in `server/index.js` when `NODE_ENV !== 'production'`) populates `server/data/users.json` with 3 test colleague accounts (`hv@jhj`, `jeyashree@jhj`, `jayanth@jhj`) alongside `admin@jhj`.
- **ML/RAG Fallbacks:** `src/ml/shap_explainer.py` + `src/agent/rag_engine.py` gracefully fall back to local numpy/rule logic when `joblib`/`sklearn` absent.
- **Known Adjacent Issue:** `src/agent/operations_agent.py:138` raises `KeyError: 'optimal_action'` on `/api/v1/copilot/chat` (needs key alignment with `src/cost_engine/financial_matrix.py`).
