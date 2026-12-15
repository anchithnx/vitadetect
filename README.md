# VitaDetect

AI-powered web app that estimates possible vitamin and mineral deficiencies
from an uploaded photo (face, tongue, nails, eyes, or skin), and returns an
educational report: symptoms, causes, food recommendations, lifestyle tips,
supplements, a recovery timeline, and nutrition dashboard.

**The image-classification model is not yet trained.** The frontend ships
with realistic mock predictions so the entire UI/UX is complete and demo-able
today. Swapping in the real TensorFlow/Keras model later requires touching
exactly two files (see [Connecting the real AI model](#connecting-the-real-ai-model)) —
no UI changes.

---

## Tech stack

| Layer     | Tech                                                                                      |
| --------- | ----------------------------------------------------------------------------------------- |
| Frontend  | React 18 (Vite), Tailwind CSS, Framer Motion, React Router, Axios, Lucide Icons, Recharts |
| Backend   | Flask (Python), REST API, CORS                                                            |
| Database  | MongoDB (optional — falls back to in-memory storage if unset)                            |
| Future AI | TensorFlow/Keras CNN via `POST /predict`                                                |

## Project structure

```
nutrivision-ai/
├── client/                  # React frontend (Vite)
│   └── src/
│       ├── components/
│       │   ├── layout/      # Navbar, Footer
│       │   ├── ui/          # Badge, ProgressBar, ScanIllustration
│       │   ├── detection/   # UploadCard, ScanningOverlay
│       │   ├── result/      # PredictionCard, symptoms/foods/etc, timeline
│       │   ├── dashboard/   # NutritionDashboard
│       │   └── charts/      # ConfidenceChart (Recharts)
│       ├── pages/           # Landing, Detection, Result, Dashboard, HistoryPage, Admin
│       ├── services/        # apiClient (Axios), predictionService, mockData
│       ├── hooks/           # useTheme (dark mode), useToast
│       └── utils/           # formatting helpers
└── server/                  # Flask backend
    ├── routes/              # Blueprints: /upload /predict /history /report /feedback
    ├── controllers/         # Request handlers, call into services/
    ├── services/            # storage_service, report_service, mongo_service
    ├── models/              # report_model.py/image and symptoms models
    ├── ai/                  # model_service.py — mock predictor + real-model hook
    └── uploads/              # saved images (gitignored)
```

## Getting started

### Frontend

```bash
cd client
npm install
npm run dev
```

Opens on `http://localhost:5173`. It talks to the mock prediction service by
default (`VITE_USE_MOCK_API=true` in `client/.env`), so **you can run and
click through the entire app without the backend running at all.**

### Backend (optional while using mock mode)

```bash
cd server
python -m venv venv && source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
python app.py
```

Runs on `http://localhost:5000`. The Vite dev server proxies `/api/*` to it
(see `client/vite.config.js`), so once you flip `VITE_USE_MOCK_API=false` in
`client/.env`, the frontend will call the real Flask endpoints seamlessly.

MongoDB is optional: if `MONGO_URI` is unset in `server/.env`, reports are
kept in an in-memory list for the life of the process — fine for local dev,
not for production.

## Logo

Drop your transparent-background logo at `client/public/logo.png` (square,
128px+ recommended). It's picked up automatically in three places — the
navbar, the login/signup cards, and the splash screen shown when the app
first opens — via the shared `<Logo />` component
(`client/src/components/ui/Logo.jsx`). Until that file exists, everything
falls back to a default icon mark, so nothing breaks in the meantime.

## Login & Signup

Auth follows the same "mock now, real later" pattern as predictions:

- **Frontend**: `useAuth()` (`client/src/hooks/useAuth.jsx`) wraps the app
  and exposes `user`, `isAuthenticated`, `login()`, `signup()`, `logout()`.
  `/dashboard`, `/history`, and `/admin` are wrapped in `<ProtectedRoute>`
  and redirect to `/login` if you're signed out. While
  `VITE_USE_MOCK_API=true`, accounts are created and stored in
  `localStorage` on your own machine — nothing is sent anywhere.
- **Backend**: `POST /api/auth/register`, `POST /api/auth/login`, and
  `GET /api/auth/me` are already implemented in
  `server/controllers/auth_controller.py` with password hashing
  (`werkzeug.security`) and simple bearer tokens, backed by MongoDB or the
  same in-memory fallback used elsewhere. Flip `VITE_USE_MOCK_API=false` and
  the frontend auth flow talks to these with no other changes.

## REST API

| Method | Endpoint               | Description                                         |
| ------ | ---------------------- | --------------------------------------------------- |
| POST   | `/api/auth/register` | Create an account, returns `{ user, token }`      |
| POST   | `/api/auth/login`    | Log in, returns `{ user, token }`                 |
| GET    | `/api/auth/me`       | Current user from `Authorization: Bearer <token>` |
| POST   | `/api/upload`        | Save an image without running prediction            |
| POST   | `/api/predict`       | Upload + run inference, returns a full report       |
| GET    | `/api/history`       | List past reports (summary fields)                  |
| GET    | `/api/report/:id`    | Full report detail                                  |
| DELETE | `/api/report/:id`    | Delete a report                                     |
| POST   | `/api/feedback`      | Submit feedback on a report                         |
| GET    | `/api/health`        | Health check                                        |

### `POST /predict` response shape

```json
{
  "id": "pred_ab12cd34ef",
  "date": "2026-07-25T10:00:00Z",
  "prediction": "Vitamin B12 Deficiency",
  "confidence": 94,
  "severity": "Moderate",
  "symptoms": ["Fatigue", "Pale Skin", "Hair Loss", "Weakness", "Mouth Ulcers"],
  "causes": ["Poor diet", "Low absorption"],
  "foods": ["Eggs", "Milk", "Fish", "Spinach", "Beans"],
  "recommendations": ["Eat leafy vegetables", "Increase protein intake", "Consult a doctor"]
}
```

The frontend's `mockData.js` mirrors this exact shape (with a few extra
display-only fields like `foods[].grams`, `recoveryTimeline`, `breakdown`,
and `dashboard` used purely for the richer UI) — align your trained model's
output to it and nothing downstream needs to change.

## Connecting the real AI model

Two files are the integration surface:

1. **`server/ai/model_service.py`** — implement the commented-out block
   inside `predict_from_image()` to load your trained Keras/TensorFlow model,
   preprocess the uploaded image, and map the predicted class to the same
   response shape the mock returns.
2. **`server/.env`** — set `USE_MOCK_MODEL=false` and `MODEL_PATH` to your
   `.h5`/SavedModel path.

Then in `client/.env`, set `VITE_USE_MOCK_API=false`. That's it — every page
(Detection, Result, Dashboard, History, Admin) keeps working unchanged
because they all go through `predictionService.js`.

## Design system

- **Palette**: Primary `#2563EB`, Secondary `#10B981`, Accent `#F59E0B`,
  Danger `#EF4444`, Background `#F8FAFC`, white cards, soft shadows, rounded
  corners — matches the brief exactly, with a dark-mode variant.
- **Type**: Space Grotesk (display), Inter (body), IBM Plex Mono (data/labels
  — confidence %, dates, stats), for a clinical-diagnostic feel.
- **Signature element**: an animated "scan HUD" — corner brackets, a sweeping
  scanline, and floating vitamin readouts over a face silhouette — used on
  the hero and throughout the detection/loading flow to visually tie the
  brand to what the product actually does.

## Notes on scope

This is a complete, working scaffold covering every page and flow in the
brief with mock data end-to-end. A few "extra features" from the brief
(multi-language support, voice-assisted report reading, PDF/email/print
export, blur/low-light detection) are represented as UI affordances
(buttons, toasts) but not fully implemented — they're natural next additions
once the real model and auth/user accounts are in place.
