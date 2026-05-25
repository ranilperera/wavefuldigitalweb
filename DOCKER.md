# 🐳 Running Waveful in Docker — Step by Step

Run the Waveful site as a tiny, production-grade nginx container. Final image is about **25 MB** and starts in under a second.

---

## 📋 What you need

- **Docker Desktop** installed and running
  - Windows / Mac: download from https://www.docker.com/products/docker-desktop
  - Linux: install `docker-ce` and `docker-compose-plugin` via your package manager
- Verify it's working — open a terminal and run:
  ```bash
  docker --version
  docker compose version
  ```
  You should see version numbers for both. If you do, you're good to go.

---

## 📁 Files in this project (used for Docker)

```
waveful-site/
├── index.html             ← page content
├── styles.css             ← styling
├── script.js              ← JS
├── Dockerfile             ← image build recipe (nginx:alpine)
├── nginx.conf             ← gzip, caching, security headers
├── docker-compose.yml     ← one-command launcher
└── .dockerignore          ← keeps the image lean
```

---

## 🚀 Method 1 — Easiest: docker compose (recommended)

### Step 1 — Open a terminal in the project folder

```bash
cd path/to/waveful-site
```

In VS Code: open the folder, then press `` Ctrl+` `` (backtick) to open the integrated terminal — you'll already be in the right place.

### Step 2 — Build and start the container

```bash
docker compose up -d --build
```

What this does:
- `up` — start the service
- `-d` — detached mode (runs in the background)
- `--build` — rebuild the image first (use this whenever you change files)

First build takes about 10–20 seconds (downloads `nginx:alpine`, ~12 MB). After that it's cached and rebuilds in 2–3 seconds.

### Step 3 — Open the site

Visit **http://localhost:8080** in your browser.

That's it.

### Step 4 — Check it's running

```bash
docker compose ps
```

You should see `waveful-web` with status `Up` and `(healthy)` after a few seconds.

View logs:
```bash
docker compose logs -f
```
(`-f` follows the live log; press `Ctrl+C` to exit the log view — the container keeps running.)

### Step 5 — Stop the site

```bash
docker compose down
```

This stops and removes the container. The image stays cached for next time.

### Step 6 — After editing the HTML/CSS/JS

Just rerun:
```bash
docker compose up -d --build
```

The `--build` flag rebakes the image with your new files.

---

## 🔧 Method 2 — Plain `docker` commands (no compose)

### Step 1 — Build the image

```bash
cd path/to/waveful-site
docker build -t waveful-site:latest .
```

The trailing `.` is required — it's the build context (current folder).

### Step 2 — Run the container

```bash
docker run -d --name waveful-web -p 8080:80 waveful-site:latest
```

Breakdown:
- `-d` — detached/background
- `--name waveful-web` — friendly name (so you don't deal with random IDs)
- `-p 8080:80` — map host port **8080** to container port **80** (nginx)

### Step 3 — Open http://localhost:8080

Done.

### Step 4 — Common commands

```bash
# See what's running
docker ps

# View logs
docker logs -f waveful-web

# Stop the container
docker stop waveful-web

# Remove the container (must stop first)
docker rm waveful-web

# Remove the image
docker rmi waveful-site:latest

# Restart after stopping
docker start waveful-web
```

### Step 5 — Rebuild after edits

```bash
docker stop waveful-web && docker rm waveful-web
docker build -t waveful-site:latest .
docker run -d --name waveful-web -p 8080:80 waveful-site:latest
```

(This is exactly why compose is easier — one command vs. three.)

---

## 🔍 Step-by-step verification

After starting, run these in order to confirm everything works:

```bash
# 1. Container is up
docker ps | grep waveful-web
# → should show STATUS "Up X seconds (healthy)"

# 2. Port is bound
curl -I http://localhost:8080
# → should return "HTTP/1.1 200 OK"

# 3. Site content is served
curl -s http://localhost:8080 | grep -i "waveful"
# → should print matching lines from the HTML

# 4. Gzip is working
curl -sI -H "Accept-Encoding: gzip" http://localhost:8080/styles.css | grep -i content-encoding
# → should show "Content-Encoding: gzip"
```

If all four succeed, the site is correctly containerised. ✅

---

## 🌐 Changing the port

The default is **8080** (host) → **80** (container). To change the host port:

**With compose:** edit `docker-compose.yml`:
```yaml
ports:
  - "3000:80"      # ← change 8080 to whatever you want
```
Then `docker compose up -d`.

**With plain docker:** change the `-p` flag:
```bash
docker run -d --name waveful-web -p 3000:80 waveful-site:latest
```

Common choices: `80` (default web — needs sudo on Linux/Mac), `3000`, `8080`, `8888`.

---

## 🚢 Pushing to a registry (optional, for deployment)

To deploy to a server or cloud platform, push to a container registry.

### Docker Hub example

```bash
# Login (once)
docker login

# Tag your image with your Docker Hub username
docker tag waveful-site:latest your-username/waveful-site:latest

# Push it
docker push your-username/waveful-site:latest
```

### Azure Container Registry (since Onsys is Azure-heavy)

```bash
# Login to your ACR
az acr login --name yourregistry

# Tag and push
docker tag waveful-site:latest yourregistry.azurecr.io/waveful-site:latest
docker push yourregistry.azurecr.io/waveful-site:latest
```

From there you can deploy to Azure Container Apps, App Service, or AKS in the usual way.

---

## 🧰 Troubleshooting

| Problem                                            | Fix                                                                                       |
| -------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| `Cannot connect to the Docker daemon`              | Docker Desktop isn't running. Start it.                                                   |
| `port is already allocated` / `address in use`     | Another service uses port 8080. Pick a different host port (see "Changing the port").     |
| Edits don't show in the browser                    | You need to **rebuild** — `docker compose up -d --build`. The image is a snapshot.        |
| `docker: command not found`                        | Docker isn't installed or not on PATH. Reinstall Docker Desktop and reopen your terminal. |
| `docker compose` errors but `docker-compose` works | You have the legacy v1. Either install the compose plugin or use `docker-compose` v1.     |
| Container starts then exits immediately            | Run `docker logs waveful-web` to see the nginx error message.                             |
| Browser shows "site can't be reached"              | Check `docker ps` — container may have crashed. View logs.                                |

---

## 🧪 Live-editing mode (for development inside Docker)

If you want edits to reflect **without rebuilding**, mount the source folder as a volume.

Edit `docker-compose.yml` and add a `volumes` section:

```yaml
services:
  waveful-web:
    # ... keep everything else the same ...
    volumes:
      - ./index.html:/usr/share/nginx/html/index.html:ro
      - ./styles.css:/usr/share/nginx/html/styles.css:ro
      - ./script.js:/usr/share/nginx/html/script.js:ro
```

Now `docker compose up -d` and edits to those three files appear on browser refresh — no rebuild needed. (Remove the volumes for production deployment.)

---

## 📊 Image size & performance

After building, check the image size:
```bash
docker images waveful-site
```
Expect ~**25 MB** total. That's nginx-alpine (~12 MB) plus your site files.

For comparison: a Node.js or Python-based static server would be 100–200 MB.

---

## 🛡️ What the image includes

- **Base**: `nginx:1.27-alpine` (small, security-patched)
- **Compression**: gzip enabled for HTML, CSS, JS, SVG, fonts
- **Caching**: 7 days for static assets, no-cache for HTML
- **Security headers**: X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy
- **Healthcheck**: every 30 seconds via `wget`
- **No version leak**: `server_tokens off` hides nginx version

---

*Waveful Digital Platforms · A business name of Onsys Pty Ltd · ABN 49 602 081 005*
