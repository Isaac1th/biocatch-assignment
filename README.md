# BioCatch Take-Home — Web Integration Demo

A React + Vite application simulating an online banking user journey with BioCatch SDK integration and server-side API calls.

---

## User Journey

```
Home → Login → Account Overview → Make Payment → Logout
```

---

## How It Works

### Part 1 — Client-Side SDK

The BioCatch SDK (`4ff4f23f.js`) is loaded once in `index.html` as a blocking script tag, making `window.cdApi` available across all views.

| Event | SDK call |
|---|---|
| App loads | Script tag in `<head>` loads the SDK |
| Login | `cdApi.setCustomerSessionId(newCSID)` |
| Each view render | `cdApi.changeContext("screen_name")` |
| Logout | Session cleared; new CSID generated on next login |

**CSID lifecycle:**
- Generated with `crypto.randomUUID()` at login time
- Stored in React context (`SessionContext`) for the lifetime of the session
- Replaced with a fresh UUID on every logout → re-login cycle

**Context names used:**
- `home_screen`
- `login_screen`
- `account_overview_screen`
- `payment_screen`
- `logout_screen`

### Part 2 — API Flow

All API calls are made with the native `fetch` API (no third-party HTTP library).

| User action | API call | Endpoint |
|---|---|---|
| Click "Sign In" | `init` | POST `https://hooks.zapier.com/hooks/catch/1888053/bgwofce/` |
| Click "Confirm Payment" | `getScore` | POST `https://hooks.zapier.com/hooks/catch/1888053/bgwofce/` |

**Guard:** `getScore` is disabled until `init` has returned successfully — enforced both in UI (button disabled) and in code (checks `initDone` flag from context).

---

## Running Locally

```bash
npm install
npm run dev
```

Open `http://localhost:5173` — the Vite dev server satisfies the "must run via a web server" requirement.

---

## Verifying in DevTools

### SDK loaded
- **Network tab** → filter for `4ff4f23f` — you should see the script load.
- **Console** → `[SDK] setCustomerSessionId → <uuid>` logged on login.
- **Console** → `[SDK] changeContext → <screen>` logged on every navigation.

### API calls
- **Network tab** → filter for `zapier` — two POST requests appear (init on login, getScore on payment).
- **Console** → `[API] init request →` and `[API] init response ←` show the full payload and response.

---

## Project Structure

```
src/
├── context/
│   └── SessionContext.jsx   # CSID state, login/logout, initDone flag
├── hooks/
│   └── useSdkContext.js     # Calls cdApi.changeContext on each view
├── pages/
│   ├── Home.jsx
│   ├── Login.jsx            # triggers init API
│   ├── AccountOverview.jsx  # displays CSID
│   ├── Payment.jsx          # triggers getScore API
│   └── Logout.jsx           # clears session
└── utils/
    └── api.js               # fetch-based Zapier calls
```

---

## Key Design Decisions

1. **SDK loaded in `index.html` `<head>`** — synchronous script load ensures `cdApi` exists before any React render fires, avoiding race conditions.
2. **New CSID per session** — `crypto.randomUUID()` is called inside `startSession()`, which runs at login. Logout calls `endSession()` which nulls the CSID. The next login generates a fresh one.
3. **`initDone` flag in context** — prevents `getScore` from being callable before `init` succeeds, both via disabled button state and a runtime guard.
4. **Pure `fetch` for all API calls** — no Axios or other library, as specified.
