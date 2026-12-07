# 🇮🇳 SkillSetu (कौशलसेतू) — SIH 2026 (Problem Statement SIH26246)

> **AI-Enabled Labour Market Intelligence (LMI) & Skill Demand-Supply Forecasting Engine**
> **Ministry of Skill Development & Entrepreneurship (MSDE)** | **Pilot Region: Pune Cluster, Maharashtra**

---

## 🏛️ System Architecture

SkillSetu operates across two connected, real-time layers:

1. **PLANNER LAYER (Macro LMI & Policy Cockpit)**: Demand/Supply Indices, Ranked Net Skill Gaps, 1-3 Year Holt-Winters ML Forecasting with 80%/95% CIs, 3-Mismatch Root Cause Engine, What-If Seat Simulator & Grounded AI Assistant.
2. **WORKER LAYER (Grassroots Voice-First PWA)**: Installable offline PWA supporting Marathi (मराठी), Hindi (हिंदी), and English with 3 access modes (Text, Icons+Voice, Voice-only), NSQF digital certificates, dual work proof upload with DPDP face-blurring, and 1-tap job applications.

```mermaid
graph TD
    subgraph SOURCES ["1. Institutional Data Ingestion"]
        NCS["NCS Corporate Requisitions"]
        PLFS["PLFS Labour Survey"]
        PMKVY["PMKVY & ITI MIS"]
        ESHRAM["e-Shram Worker DB"]
        GEM["GeM Infrastructure Tenders"]
    end

    subgraph WORKER ["2. Grassroots Worker PWA (Low 2G)"]
        PWA["Voice PWA (mr/hi/en)"]
        LEARN["01 Learn & NSQF Certs"]
        PROVE["02 Prove Work Proofs"]
        VOICE["03 Voice Commands"]
        WORK["04 Jobs & Applications"]
    end

    subgraph ENGINE ["3. LMI & Forecasting ML Engine"]
        CLEAN["LGD & NCO-2015 Mapping Engine"]
        GAP["Gap Score: (Demand - Supply) / Supply"]
        HW["Holt-Winters ML Forecasting (1-3 Yrs)"]
        CAUSE["3-Mismatch Decomposer (Skill/Geo/Seats)"]
    end

    subgraph PLANNER ["4. Planner Policy Cockpit"]
        DASH["Overview Cockpit Dashboard"]
        MAP["MapLibre Cluster Heatmap"]
        SIM["What-if Seat Simulator & ROI"]
        BRIEF["1-Page Policy Brief PDF Export"]
        AI["Grounded AI Assistant"]
    end

    SOURCES --> CLEAN
    WORKER -- "Realtime Telemetry Feedback" --> CLEAN
    CLEAN --> GAP
    GAP --> HW
    HW --> CAUSE
    CAUSE --> DASH
    DASH --> MAP
    DASH --> SIM
    DASH --> BRIEF
    DASH --> AI
```

---

## 🔬 Prototype vs Production Integration Specification

| Component / Feature | Prototype Implementation (SIH 2026 Prototype) | Production Systems Integration (Post-Hackathon Deployment) |
| :--- | :--- | :--- |
| **Demand Signal Ingestion** | Typed Seed Data (`jobs.ts`, `sources.ts`) | **NCS API** & **GeM Scrapers** (REST/GraphQL webhooks) |
| **Supply Signal Telemetry** | Seeded ITI/PMKVY records + PWA feedback | **Skill India Digital (SID)** & **DGT MIS Database** |
| **Worker Identity & Auth** | SHA-256 Hashed Phone OTP simulation (DPDP Act) | **e-Shram API** & **Aadhaar Vault / DigiLocker OAuth** |
| **Forecasting Engine** | Client-side TypeScript Holt-Winters Engine | **Python FastAPI Microservice** (Prophet + PyTorch LSTM) |
| **LGD & NCO Mapping** | Rule-based string alignment engine | **NIC LGD Portal API** & **NCO-2015 Classification DB** |
| **Grounded AI Assistant** | Anthropic API + Grounded Fallback Tool Execution | **MSDE On-Premise Llama-3-70B / Claude Enterprise API** |
| **PWA Offline Shell** | Service Worker (`sw.js`) with Cache-First strategy | **NIC CDAC PWA Edge CDN** & Push Notification Gateway |

---

## ⚡ Quick Start & Development Setup

### Prerequisites
- Node.js `v18.x` or higher
- npm `v9.x` or higher

### Installation

```bash
# 1. Clone repository
git clone https://github.com/your-org/skill-setu.git
cd skill-setu

# 2. Install dependencies
npm install

# 3. Environment Configuration
# Create .env.local file:
echo "ANTHROPIC_API_KEY=your_anthropic_api_key_here" > .env.local

# 4. Run Development Server
npm run dev
```

Open `http://localhost:3000` (or `http://localhost:3001`) in your browser.

---

## 🧪 Testing & Verification

```bash
# Run Vitest Unit Test Suite (22/22 Passing)
npx vitest run

# Run Next.js Production Build Verification (23/23 Routes Clean)
npm run build
```

---

## 🌐 Key Routes Map

- **Landing Page**: `/`
- **Planner Overview Cockpit**: `/planner`
- **District Heatmap**: `/planner/map`
- **1-3 Year Holt-Winters Forecast**: `/planner/forecast`
- **3-Mismatch Cause Engine**: `/planner/causes`
- **What-If Seat Simulator**: `/planner/simulator`
- **8-Stage LMI Pipeline**: `/planner/pipeline`
- **Data Sources & CSV Ingestion**: `/planner/sources`
- **District Side-by-Side Compare**: `/planner/compare`
- **Grounded AI Assistant**: `/planner/ask`
- **Worker Voice-First PWA**: `/worker`
- **Public Certificate Verification**: `/verify/MSDE-NSDC-2026-PV-8842`
- **Design System QA**: `/design`

---

## 🎯 Live Presentation Demo Checklist

1. **Planner Overview (`/planner`)**: Point out 4 StatTiles. Note the Net Skill Gap formula: `(Demand - Supply) / Supply`.
2. **Demo Mode Signal Trigger**: Click `⚡ Simulate Worker Signal` in the Grassroots Telemetry panel and watch live supply points aggregate.
3. **Cause Decomposition (`/planner/causes`)**: Demonstrate 62% Geographic Mismatch for Electricians in Pune City.
4. **Seat Simulator (`/planner/simulator`)**: Adjust the ITI seat slider to `+200 seats` and view the verdict card (*Closes 63% of deficit by 2028*).
5. **Worker PWA (`/worker`)**: Switch Access Mode to `Voice-Only` or `Icons+Voice`. Click the microphone and trigger a Marathi voice query (*"पुण्यात विजेच्या नोकऱ्या दाखवा"*).
6. **PDF Brief Export**: Click `Brief PDF` in topbar to generate the official 1-page executive printable policy brief.
