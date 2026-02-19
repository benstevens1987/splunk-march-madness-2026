# Splunk Sports — NCAA & World Cup Bracket Picker

Web app for predicting **NCAA March Madness** and **FIFA World Cup 2026** brackets. Submissions can be sent to Splunk via HTTP Event Collector (HEC) with sourcetypes `ncaa_submission` and `worldcup_submission`.

- **NCAA:** Full bracket (Round of 32 → Championship) and submit your champion.
- **World Cup:** 12 groups (A–L), pick 1st–4th in each; 32-team knockout (R32 → R16 → QF → SF → Final); submit predictions to Splunk.

---

## Running on an EC2 Instance

### 1. Prerequisites on the EC2 instance

- **Node.js 18+** (for building). Example on Amazon Linux 2023:
  ```bash
  sudo dnf install -y nodejs npm
  # or use nvm: curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash && nvm install 20
  ```
- **Git** (to clone the repo):
  ```bash
  sudo dnf install -y git   # Amazon Linux
  ```

### 2. Clone and build

```bash
git clone <your-repo-url> splunk-march-madness-2026
cd splunk-march-madness-2026
npm ci
npm run build
```

The production build is written to **`dist/`** (static files: `index.html` and assets). You do **not** need Node running in production if you serve these files with a web server.

### 3. Environment variables (for the build)

HEC is configured at **build time** via Vite env vars. Create a `.env` (or `.env.production`) in the project root **before** running `npm run build`:

```bash
# Copy from example
cp .env.example .env

# Edit and set (use your Splunk HEC URL and token)
VITE_SPLUNK_HEC_URL=https://your-splunk-host:8088
VITE_SPLUNK_HEC_TOKEN=your-hec-token
```

- **`VITE_SPLUNK_HEC_URL`** — Base URL of Splunk HEC (port **8088**), no path, no trailing slash.  
  Examples: `https://splunk.example.com:8088`, `https://http-inputs-<tenant>.splunkcloud.com`
- **`VITE_SPLUNK_HEC_TOKEN`** — HEC token from Splunk: **Settings → Data inputs → HTTP Event Collector**.

Then rebuild:

```bash
npm run build
```

If these are not set, the app still runs but submissions are only stored in the browser (localStorage); they will not be sent to Splunk.

### 4. Serve the built app with a web server

Serve the contents of the **`dist/`** directory over HTTP(S). Two common options:

#### Option A: Nginx

1. Install nginx:
   ```bash
   sudo dnf install -y nginx   # Amazon Linux
   ```

2. Copy the built app to a directory nginx can read, e.g.:
   ```bash
   sudo mkdir -p /var/www/splunk-sports
   sudo cp -r dist/* /var/www/splunk-sports/
   ```

3. Add a server block (e.g. `/etc/nginx/conf.d/splunk-sports.conf`):
   ```nginx
   server {
       listen 80;
       server_name _;   # or your domain / EC2 DNS name
       root /var/www/splunk-sports;
       index index.html;
       location / {
           try_files $uri $uri/ /index.html;
       }
   }
   ```

4. Start or reload nginx:
   ```bash
   sudo systemctl enable nginx
   sudo systemctl start nginx
   sudo nginx -t && sudo systemctl reload nginx
   ```

5. Open the EC2 security group so port **80** (and **443** if you add TLS) is allowed from the right sources.

#### Option B: Simple static server (Node)

For a quick test or small setup you can use a static server:

```bash
npx serve -s dist -l 3000
```

Run under a process manager (e.g. systemd or PM2) if you want it to stay up after you log out.

### 5. HTTPS (recommended for production)

- Put a reverse proxy (e.g. nginx or Caddy) in front of the app and terminate TLS.
- Use a certificate from **Let’s Encrypt** (e.g. with certbot) or your own CA.
- Ensure the security group allows **443** and that the proxy serves the same `dist/` content as above.

### 6. Splunk HEC and CORS

- The app sends events **directly from the browser** to the URL in `VITE_SPLUNK_HEC_URL`.
- Your Splunk HEC must be reachable from the **user’s browser** (not only from EC2). If Splunk is on a private URL, users’ browsers cannot reach it; in that case you’d need a backend proxy on EC2 that forwards to HEC (not included in this repo).
- Splunk must allow the HEC URL in **Settings → Data inputs → HTTP Event Collector** (and any CORS / allowed-origin settings if applicable).

### 7. Quick checklist

| Step | Action |
|------|--------|
| 1 | Install Node.js 18+ and Git on EC2 |
| 2 | Clone repo, run `npm ci` and `npm run build` |
| 3 | Create `.env` with `VITE_SPLUNK_HEC_URL` and `VITE_SPLUNK_HEC_TOKEN`, then run `npm run build` again |
| 4 | Serve `dist/` with nginx (or another web server) |
| 5 | Open port 80 (and 443 if using HTTPS) in the EC2 security group |
| 6 | Ensure Splunk HEC is reachable from clients and accepts the token |

---

## Local development

```bash
npm install
cp .env.example .env
# Edit .env with VITE_SPLUNK_HEC_URL and VITE_SPLUNK_HEC_TOKEN
npm run dev
```

In dev, the Vite dev server proxies `/api/hec` to your HEC URL to avoid CORS. Production builds call the HEC URL directly from the browser.

---

## Sourcetypes in Splunk

- **NCAA submissions:** `sourcetype=ncaa_submission`
- **World Cup submissions:** `sourcetype=worldcup_submission`

Use these in searches or dashboards to separate the two tournaments.
