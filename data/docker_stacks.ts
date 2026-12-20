// Demos de Trabajo & Stacks de Infraestructura (Work Demos)

export interface StackData {
  id?: string;
  name: string;
  title: string;
  tag: "repos" | "trabajo" | "homelab";
  environment: string;
  repoUrl?: string;
  repoPlatform?: "github" | "gitlab";
  description: string;
  readme?: string;
  compose: string;
  codeTitle?: string;
}

// ============================================================================
// 1. REPOSITORIOS Y PROYECTOS DESTACADOS DE INFRAESTRUCTURA (FEATURED REPOS)
// ============================================================================

export const docker_1: StackData = {
  name: "ServerInfraestructureDockers",
  title: "Fedora Server Infrastructure (Lenovo M920s)",
  tag: "repos",
  environment: "Fedora Server 41 / Lenovo M920s (Headless)",
  repoUrl: "https://github.com/JessVolet/ServerInfraestructureDockers",
  repoPlatform: "github",
  description: "Documentación oficial, arquitectura declarativa y asistente modular de despliegue (scripts 01 a 05) para servidor Lenovo ThinkCentre M920s basado exclusivamente en Fedora Server Edition (headless). Incluye Nginx Proxy Manager, AdGuard Home, Gitea, MySQL, WebDAV, Diana App y Portainer CE.",
  codeTitle: "install.sh // Modular Deployment Wizard",
  compose: `#!/bin/bash
# ============================================================================
# Asistente de Instalación Modular - ServerInfraestructureDockers
# Optimizado para Fedora Server Edition (Headless) en Lenovo ThinkCentre M920s
# ============================================================================

set -euo pipefail

echo "========================================================"
echo "  FEDORA SERVER INFRASTRUCTURE DEPLOYMENT WIZARD        "
echo "========================================================"

# Paso 1: Configurar variables (.env) y motor Podman
echo "[1/5] Configurando variables de entorno y Tailscale IP..."
./scripts/01-config.sh

# Paso 2: Paquetes DNF (Podman, Netavark, Cockpit, Firewalld)
echo "[2/5] Instalando dependencias base del sistema..."
./scripts/02-install-packages.sh

# Paso 3: Configuración de Redes (Tailscale, Puerto 53, Firewalld, Bridge)
echo "[3/5] Configurando red frontend_proxy y desactivando systemd-resolved:53..."
./scripts/03-setup-network.sh

# Paso 4: Despliegue del Centro de Control Portainer CE
echo "[4/5] Desplegando Portainer CE y stacks base..."
./scripts/04-deploy-services.sh

# Paso 5: Verificación y resumen del sistema
echo "[5/5] Infraestructura desplegada con éxito. Accede a Portainer en http://\${TAILSCALE_IP}:9000"`,
  readme: `# Infraestructura de Servidor Doméstico (Fedora Server Edition)
## Home Server Infrastructure (Lenovo ThinkCentre M920s)

Documentación oficial, arquitectura declarativa y asistente modular de despliegue para el servidor Lenovo ThinkCentre M920s basado exclusivamente en Fedora Server Edition (headless).

---

### Idiomas / Languages & Naming Note
- **Documentación en Español:** [docs/es/00_inicio.md](https://github.com/JessVolet/ServerInfraestructureDockers/blob/master/docs/es/00_inicio.md)
- **English Documentation:** [docs/en/00_index.md](https://github.com/JessVolet/ServerInfraestructureDockers/blob/master/docs/en/00_index.md)

> **Nota de Idioma y Personalización / Note on Naming & Customization:**
> - **ES:** Las rutas de carpetas, nombres de variables y comandos internos del repositorio utilizan convenciones en español por defecto (ej. \`servicios/\`, \`/mnt/sda1/servicios/\`), pero cualquier usuario puede personalizar y renombrar las carpetas libremente a sus propias preferencias.
> - **EN:** Default folder paths, variables, and internal commands use Spanish naming conventions by default (e.g. \`servicios/\`, \`/mnt/sda1/servicios/\`), but users are completely free to customize and rename them to their convenience.

---

### Estructura del Repositorio
\`\`\`text
.
├── README.md                 # Resumen general y guía rápida (ES/EN)
├── install.sh                # Asistente modular exclusivo para Fedora Server
├── networks.sh               # Inicializador de la red bridge (frontend_proxy)
├── .env.example              # Plantilla de variables globales
├── assets/                   # Diagramas y recursos de arquitectura
│   ├── infraestructurasimple.png
│   ├── redinterna-drawio.png
│   └── nginxfuncion-drawio_1784775982846_0.png
│
├── docs/                     # Documentación Oficial Bilingüe
│   ├── es/                   # Guías en Español
│   │   ├── 00_inicio.md
│   │   ├── 01_almacenamiento.md
│   │   ├── 02_docker_podman.md
│   │   └── 03_despliegue.md
│   └── en/                   # Official English Guides
│       ├── 00_index.md
│       ├── 01_storage.md
│       ├── 02_docker_podman.md
│       └── 03_deployment.md
│
├── scripts/                  # Módulos de instalación para Fedora Server
│   ├── 01-config.sh          # Paso 1: Configurar variables (.env) y motor
│   ├── 02-install-packages.sh# Paso 2: Paquetes dnf (Podman, Netavark, Cockpit)
│   ├── 03-setup-network.sh   # Paso 3: Redes (Tailscale, Puerto 53, firewalld, Bridge)
│   ├── 04-deploy-services.sh # Paso 4: Despliegue del Panel Portainer CE
│   └── 05-backup-restore.sh  # Paso 5: Respaldos y Migración de SO (.tar.gz)
│
└── servicios/                # Plantillas oficiales de docker-compose.yml
    ├── nginx-proxy-manager/  # Reverse Proxy y SSL
    ├── adguard/              # DNS Server & Rewrites (100.66.239.51:53)
    ├── gitea/                # Servidor Git Self-hosted
    ├── mysql/                # Base de Datos Relacional MySQL 8.0
    ├── files/                # WebDAV / Almacenamiento de archivos
    ├── diana_app/            # Plantilla para apps web / Laravel
    └── portainer/            # Panel de Administración UI
\`\`\`

---

### Asistente de Instalación (Fedora Server Only)
> **ATENCIÓN:** Este instalador está optimizado únicamente para Fedora Server Edition.

\`\`\`bash
chmod +x install.sh
./install.sh
\`\`\`

#### Flujo del Asistente (Pasos 1 a 4):
1. **Configuración de Entorno:** Detecta la IP de Tailscale y configura el motor Podman en \`.env\`.
2. **Instalación dnf:** Instala \`podman\`, \`podman-compose\`, \`netavark\`, \`cockpit\`, \`firewalld\` y librerías base.
3. **Redes y Firewall:** Configura reglas en \`firewalld\`, desactiva el puerto 53 en \`systemd-resolved\` para AdGuard Home y crea la red bridge \`frontend_proxy\`.
4. **Centro de Control:** Levanta Portainer CE (\`http://<IP>:9000\`) para gestionar el resto de los stacks visualmente.`
};

export const docker_2: StackData = {
  name: "dotfiles-glances",
  title: "Dotfiles Glances API",
  tag: "repos",
  environment: "Python Bottle / Glances API / Systemd Service",
  repoUrl: "https://gitlab.com/sowtarez/dotfiles-glances",
  repoPlatform: "gitlab",
  description: "API wrapper automatizada y configuración de servidor para monitoreo de recursos del host, contenedores Podman/Docker, interfaces de red, almacenamiento y alertas de sistema mediante Glances y el framework Bottle de Python.",
  codeTitle: "glances-api.service // One-Line Installer & Systemd Unit",
  compose: `# One-Line Automated Deployment via GitLab
curl -fsSL https://gitlab.com/sowtarez/dotfiles-glances/-/raw/main/server-dotfiles/scripts/install.sh | sudo bash

# Unit File: /etc/systemd/system/glances-api.service
[Unit]
Description=Dotfiles Glances API Server
After=network.target glances.service

[Service]
Type=simple
User=root
WorkingDirectory=/opt/dotfiles-glances/server-dotfiles/scripts
ExecStart=/usr/bin/python3 main.py
Restart=always
RestartSec=5

[Install]
WantedBy=multi-user.target`,
  readme: `# Dotfiles Glances API
**Project ID:** 85301114

An automated API wrapper and server configuration for monitoring host resources, containers, networks, storage, and system metrics via Glances and Bottle Python framework.

---

### 🛠️ Features
- **System Monitoring:** Exposes endpoints for CPU, memory, storage, processes, network, and alerts.
- **Container Tracking:** Built-in routes for Podman/Docker container inspection.
- **Automated Installation:** Single-command installer script that manages package dependencies and systemd service integration.
- **Package Manager Auto-Detection:** Native support for both \`apt\` (Debian/Ubuntu) and \`dnf\` (RHEL/Fedora/Rocky).

---

### 📂 Repository Structure
\`\`\`text
.
├── README.md
├── endpoints.md
└── server-dotfiles
    ├── scripts
    │   ├── install.sh
    │   ├── main.py
    │   └── routes
    │       ├── alerts.py
    │       ├── containers.py
    │       ├── example.py
    │       ├── information.py
    │       ├── __init__.py
    │       ├── network.py
    │       ├── processes.py
    │       ├── resources.py
    │       └── storage.py
    └── systemd
        └── glances-api.service
\`\`\`

---

### 🚀 One-Line Installation
Run the following command on your target server to automatically install dependencies (\`git\`, \`python3\`, \`python3-bottle\`, \`glances\`), clone the repo to \`/opt/dotfiles-glances\`, and set up the systemd service:

\`\`\`bash
curl -fsSL https://gitlab.com/sowtarez/dotfiles-glances/-/raw/main/server-dotfiles/scripts/install.sh | sudo bash
\`\`\`

---

### ⚙️ Manual Installation
If you prefer to clone and install the project manually:
1. **Clone the repository:**
   \`\`\`bash
   git clone https://gitlab.com/sowtarez/dotfiles-glances.git
   cd dotfiles-glances
   \`\`\`
2. **Make the installer executable:**
   \`\`\`bash
   chmod +x server-dotfiles/scripts/install.sh
   \`\`\`
3. **Run the installer with root privileges:**
   \`\`\`bash
   sudo ./server-dotfiles/scripts/install.sh
   \`\`\`

---

### 🔧 Service Management
The installation configures a systemd unit named \`glances-api.service\`.

| Task | Command |
| :--- | :--- |
| **Check Status** | \`sudo systemctl status glances-api.service\` |
| **Restart Service** | \`sudo systemctl restart glances-api.service\` |
| **Stop Service** | \`sudo systemctl stop glances-api.service\` |
| **View Live Logs** | \`sudo journalctl -u glances-api.service -f\` |

---

### 🌐 API Routes Overview
The application organizes endpoints under \`server-dotfiles/scripts/routes/\`:
- \`information.py\` – System metadata and general host info
- \`resources.py\` – CPU, RAM, and system load metrics
- \`containers.py\` – Podman / Docker container statistics
- \`network.py\` – Network interface traffic and bandwidth usage
- \`storage.py\` – Disk usage, partitions, and I/O rates
- \`processes.py\` – Process list and resource consumption
- \`alerts.py\` – System warning thresholds and active alerts

For complete API documentation, detailed endpoint schemas, and sample JSON responses, see [endpoints.md](https://gitlab.com/sowtarez/dotfiles-glances/-/blob/main/endpoints.md).

---

### 📄 License
Distributed under the MIT License.`
};

export const docker_3: StackData = {
  name: "VGUARD v3.0",
  title: "VGUARD v3.0 Policy Engine",
  tag: "repos",
  environment: "Fedora Server / RHEL / Storage & SELinux CLI/TUI",
  repoUrl: "https://github.com/JessVolet/vguard",
  repoPlatform: "github",
  description: "Herramienta de automatización modular, declarativa y con estado para CLI y TUI (whiptail), diseñada para auditar, aplicar y mantener almacenamiento, políticas POSIX granulares por volumen/subcarpeta y contextos de seguridad SELinux en entornos Linux (Fedora Server / RHEL).",
  codeTitle: "vguard.conf // Volume Guard Declarative Policy Engine",
  compose: `{
  "managed_volumes": {
    "ocis_data": {
      "tier": "contenedor_hdd",
      "path": "/mnt/sda1/servicios/ocis_data",
      "policy": {
        "owner": "1000",
        "group": "1000",
        "mode_dir": "0775",
        "mode_file": "0664",
        "selinux_context": "container_file_t",
        "allow_subfolder_overrides": true
      },
      "subfolder_policies": {
        "onlyoffice/data": {
          "owner": "1000",
          "group": "1000",
          "mode_dir": "0775",
          "mode_file": "0664",
          "selinux_context": "container_file_t"
        }
      }
    },
    "mysql": {
      "tier": "lvm_nvme_fast",
      "path": "/mnt/nvme_fast/mysql",
      "policy": {
        "owner": "27",
        "group": "27",
        "mode_dir": "0700",
        "mode_file": "0600",
        "selinux_context": "container_file_t",
        "allow_subfolder_overrides": false
      }
    }
  }
}`,
  readme: `# VGUARD v3.0 (Volume Guard & Infrastructure Policy Engine)

VGUARD v3.0 is a modular, declarative, stateful CLI and TUI automation tool designed to enforce, audit, and maintain storage, volume allocation, custom per-volume POSIX policies, and SELinux security contexts on Linux server environments (Fedora Server / RHEL family).

**Language translations:**
- Spanish Documentation (\`README.es.md\`)

---

### The 4 Pillars of VGUARD v3.0 Architecture

#### 1. Strict Decoupling of Read & Write Operations (Read-Only Audit vs. Explicit Auto-Heal)
- **100% Read-Only Operations:** Commands like \`vguard status\`, \`vguard list\`, \`vguard context\`, \`vguard audit\`, and \`vguard selected tree\` read file system attributes, mounted status, disk usage, and permission drift. They never execute \`chmod\`, \`chown\`, or \`restorecon\` in the background.
- **Explicit Write Operations:** Commands like \`vguard heal\`, \`vguard selected heal\`, and \`vguard heal-all\` perform state restoration only when explicitly invoked by the administrator.

#### 2. Custom Per-Volume & Subfolder Policy Engine (\`vguard.conf\` & \`.json\` Policies)
Instead of forcing static global permissions, VGUARD v3.0 allows declaring granular, custom per-volume and subfolder policies in \`/etc/vguard/vguard.conf\` (or \`$HOME/.config/vguard/vguard.conf\`):

\`\`\`json
{
  "managed_volumes": {
    "ocis_data": {
      "tier": "contenedor_hdd",
      "path": "/mnt/sda1/servicios/ocis_data",
      "policy": {
        "owner": "1000",
        "group": "1000",
        "mode_dir": "0775",
        "mode_file": "0664",
        "selinux_context": "container_file_t",
        "allow_subfolder_overrides": true
      },
      "subfolder_policies": {
        "onlyoffice/data": {
          "owner": "1000",
          "group": "1000",
          "mode_dir": "0775",
          "mode_file": "0664",
          "selinux_context": "container_file_t"
        }
      }
    },
    "mysql": {
      "tier": "lvm_nvme_fast",
      "path": "/mnt/nvme_fast/mysql",
      "policy": {
        "owner": "27",
        "group": "27",
        "mode_dir": "0700",
        "mode_file": "0600",
        "selinux_context": "container_file_t",
        "allow_subfolder_overrides": false
      }
    }
  }
}
\`\`\`
*Predefined policy templates are available in \`/etc/vguard/policies/\` (\`default.json\`, \`container.json\`, \`database.json\`, \`share.json\`).*

#### 3. Tree Inspection & Interactive TUI Explorer (\`tree\` & \`explore\`)
- **ASCII Tree Inspection:** \`vguard selected tree\` renders an ASCII tree of nested subfolders displaying \`[owner:group mode selinux]\` attributes without altering files.
- **Interactive TUI Explorer:** \`vguard selected explore\` launches an interactive terminal navigator powered by \`whiptail\` to browse nested directories, create subfolders, configure policies, and run Auto-Heal.

#### 4. Stateful Session Context (\`/run/vguard/context.json\`)
Lock onto an active target volume with \`vguard select <volume>\` and execute subsequent operations using \`vguard selected <action>\` without re-typing target paths.

---

### CLI v3.0 Command Reference

| Category | Command | Description |
| :--- | :--- | :--- |
| **Context** | \`vguard select [<tier>] <volume>\` | Marks a managed storage volume as the active workspace target. |
| **Context** | \`vguard context\` \| \`vguard selected\` | Displays active workspace details, disk usage, SELinux, and health. |
| **Context** | \`vguard unselect\` \| \`vguard clear\` | Clears active workspace context. |
| **Selected** | \`vguard selected status\` | Audits active target status (100% Read-Only). |
| **Selected** | \`vguard selected tree\` | Displays nested subfolder ASCII tree with attributes (Read-Only). |
| **Selected** | \`vguard selected explore\` | Opens the interactive TUI directory explorer (Whiptail). |
| **Selected** | \`vguard selected mkdir <nested_path>\` | Creates nested subdirectories inheriting policy. |
| **Selected** | \`vguard selected set-policy <subpath>\` | Sets custom subfolder policy (\`--owner 1000:1000 --mode 0775\`). |
| **Selected** | \`vguard selected heal\` | Explicitly restores POSIX permissions and SELinux on active target. |
| **Selected** | \`vguard selected audit\` | Evaluates permission drift on active target (Read-Only). |
| **Selected** | \`vguard selected resize <size>\` | Hot-extends LVM volume and XFS filesystem of active target. |
| **Selected** | \`vguard selected rename <new_name>\` | Renames directory, LVM LV, fstab, and metadata of active target. |
| **Selected** | \`vguard selected snap [size]\` | Provisions point-in-time LVM snapshot for active target. |
| **Selected** | \`vguard selected delete\` | Safe removal of active target with double verification. |
| **Global** | \`vguard list\` \| \`vguard ls\` \| \`vguard status\` | Lists all managed volumes (Read-Only), highlighting \`[ACTIVE]\` volume. |
| **Global** | \`vguard tree [<target>]\` | Displays nested subfolder ASCII tree for any target (Read-Only). |
| **Global** | \`vguard explore [<target>]\` | Opens TUI interactive explorer for any target. |
| **Global** | \`vguard create <tier> <name> [size]\` | Provisions new volume and automatically marks it as active target. |
| **Global** | \`vguard heal-all\` | Explicitly audits and heals all managed storage volumes system-wide. |
| **Global** | \`vguard update\` | Self-updates VGUARD codebase via Git pull and reinstalls links. |
| **Global** | \`vguard uninstall\` | Launches VGUARD uninstaller. |

---

### Release Versioning & Git Tags
- **v1.0.0:** Baseline storage provisioning, LVM volumes, metadata tracking, and basic self-healing.
- **v2.0.0:** Introduction of Stateful Workspace Context (\`vguard select\`, \`vguard selected\`) and global batch healing (\`vguard heal-all\`).
- **v3.0.0:** Decoupled Read-Only auditing, per-volume/subfolder JSON policy engine, nested ASCII tree inspection, TUI explorer (whiptail), i18n localization, and structured CLI menu architecture.

---

### Example v3.0 Operational Workflow
\`\`\`bash
# 1. Select active volume context
vguard select ocis_data

# 2. Inspect nested tree in 100% Read-Only mode
vguard selected tree

# 3. Create nested subfolder structure
vguard selected mkdir onlyoffice/data/cache

# 4. Set custom subfolder policy
vguard selected set-policy onlyoffice --owner 1000:1000 --mode 0775

# 5. Explore subfolders interactively via TUI
vguard selected explore

# 6. Explicitly run Auto-Heal to enforce policies
sudo vguard selected heal
\`\`\``
};

// ============================================================================
// 2. ENTORNO INSTITUCIONAL (TRABAJO / INSTITUTIONAL) STACKS
// ============================================================================

export const docker_4: StackData = {
  name: "Outline Wiki & Mailpit Stack",
  title: "Outline & Mailpit",
  tag: "trabajo",
  environment: "Entorno Institucional",
  description: "Ecosistema para documentación colaborativa estilo Notion con base de datos PostgreSQL, caché en Redis y Mailpit para capturar correos SMTP locales e integración OIDC.",
  codeTitle: "docker-compose.yml",
  compose: `version: '3.8'

services:
  # --- OUTLINE (WIKI ESTILO NOTION) ---
  outline:
    image: docker.getoutline.com/outlinewiki/outline:latest
    container_name: dev_outline
    restart: always
    environment:
      - NODE_ENV=production
      - URL=http://docs.institutional.local
      - PORT=3000
      - SECRET_KEY=\${OUTLINE_SECRET_KEY:-[REDACTED_OUTLINE_SECRET_KEY]}
      - UTILS_SECRET=\${OUTLINE_UTILS_SECRET:-[REDACTED_OUTLINE_UTILS_SECRET]}
      - PGSSLMODE=disable
      - DATABASE_URL=postgres://\${DB_USER:-outline_user}:\${DB_PASSWORD:-[REDACTED_DB_PASSWORD]}@outline_db:5432/outline?sslmode=disable
      - REDIS_URL=redis://outline_redis:6379
      - REDIS_COLLABORATION_URL=redis://outline_redis:6379
      - SMTP_HOST=mailpit
      - SMTP_PORT=1025
      - SMTP_FROM_EMAIL=no-reply@institutional.local
      # Integración Gitea (Single Sign-On / OIDC)
      - OIDC_CLIENT_ID=\${OIDC_CLIENT_ID:-[REDACTED_OIDC_CLIENT_ID]}
      - OIDC_CLIENT_SECRET=\${OIDC_CLIENT_SECRET:-[REDACTED_OIDC_CLIENT_SECRET]}
      - OIDC_AUTH_URI=http://git.institutional.local/login/oauth/authorize
      - OIDC_TOKEN_URI=http://git.institutional.local/login/oauth/access_token
      - OIDC_USERINFO_URI=http://git.institutional.local/api/v1/user
      - OIDC_DISPLAY_NAME=Gitea Institucional
    volumes:
      - outline_storage:/var/lib/outline/data
    depends_on:
      - outline_db
      - outline_redis

  outline_db:
    image: postgres:15-alpine
    container_name: dev_outline_db
    restart: always
    environment:
      POSTGRES_USER: \${DB_USER:-outline_user}
      POSTGRES_PASSWORD: \${DB_PASSWORD:-[REDACTED_DB_PASSWORD]}
      POSTGRES_DB: outline
    volumes:
      - outline_db_data:/var/lib/postgresql/data

  outline_redis:
    image: redis:alpine
    container_name: dev_outline_redis
    restart: always

  # --- MAILPIT (CAPTURA DE CORREOS) ---
  mailpit:
    image: axllent/mailpit:latest
    container_name: dev_mailpit
    restart: unless-stopped
    volumes:
      - mailpit_db_data:/data
    environment:
      - MP_MAX_MESSAGES=2000
      - MP_DATABASE=/data/mailpit.db
      - MP_SMTP_AUTH_ACCEPT_ANY=1
      - MP_SMTP_AUTH_ALLOW_INSECURE=1

volumes:
  outline_db_data:
  outline_storage:
  mailpit_db_data:`
};

export const docker_5: StackData = {
  name: "Planka Kanban Board",
  title: "Planka Kanban",
  tag: "trabajo",
  environment: "Entorno Institucional",
  description: "Tablero Kanban colaborativo auto-hospedado para organizar y planificar las tareas de desarrollo interno, persistido con PostgreSQL.",
  codeTitle: "docker-compose.yml",
  compose: `version: '3.8'

services:
  planka:
    image: ghcr.io/plankanban/planka:latest
    restart: on-failure
    volumes:
      - data:/app/data
    environment:
      - BASE_URL=http://planka.institutional.local/
      - DATABASE_URL=postgresql://\${DB_USER:-postgres}:\${DB_PASSWORD:-[REDACTED_DB_PASSWORD]}@postgres/planka
      - SECRET_KEY=\${PLANKA_SECRET_KEY:-[REDACTED_PLANKA_SECRET_KEY]}
    depends_on:
      postgres:
        condition: service_healthy

  postgres:
    image: postgres:16-alpine
    restart: on-failure
    volumes:
      - db-data:/var/lib/postgresql/data
    environment:
      - POSTGRES_DB=planka
      - POSTGRES_HOST_AUTH_METHOD=trust
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres -d planka"]
      interval: 10s
      timeout: 5s
      retries: 5

volumes:
  data:
  db-data:`
};

export const docker_6: StackData = {
  name: "Central Services Stack",
  title: "Servicios Centrales Institucionales",
  tag: "trabajo",
  environment: "Entorno Institucional",
  description: "Conjunto de servicios compartidos para almacenamiento, repositorios de código y documentación. Incluye Nginx Proxy Manager, base de datos centralizada MySQL, caché Redis, Nextcloud, Gitea, BookStack y Homepage.",
  codeTitle: "docker-compose.yml",
  compose: `version: '3.8'

services:
  proxy:
    image: jc21/nginx-proxy-manager:latest
    container_name: services_proxy
    restart: always
    ports:
      - '80:80'
      - '81:81'
      - '443:443'
    volumes:
      - ./proxy_data:/data
      - ./proxy_letsencrypt:/etc/letsencrypt
    depends_on:
      - nextcloud
      - gitea
      - bookstack

  # --- BASE DE DATOS CENTRALIZADA ---
  db:
    image: mysql:8.0
    container_name: services_db
    restart: always
    environment:
      MYSQL_ROOT_PASSWORD: \${DB_ROOT_PASSWORD:-[REDACTED_ROOT_PASSWORD]}
    ports:
      - '3306:3306'
    volumes:
      - db_data:/var/lib/mysql
    command: --innodb_flush_log_at_trx_commit=2 # Optimización HDD

  # --- CACHÉ EN RAM PARA NEXTCLOUD ---
  redis:
    image: redis:alpine
    container_name: services_redis
    restart: always

  # --- NEXTCLOUD ---
  nextcloud:
    image: nextcloud:stable
    container_name: services_nextcloud
    restart: always
    depends_on:
      - db
      - redis
    environment:
      - MYSQL_HOST=db
      - MYSQL_DATABASE=nextcloud
      - MYSQL_USER=root
      - MYSQL_PASSWORD=\${DB_PASSWORD:-[REDACTED_DB_PASSWORD]}
      - REDIS_HOST=redis
      - PHP_MEMORY_LIMIT=2G # Colchón en RAM para compensar HDD lento
      - UPLOAD_MAX_FILESIZE=16G
      - POST_MAX_SIZE=16G
    volumes:
      - nextcloud_data:/var/www/html

  # --- GITEA (EL GIT INSTITUCIONAL) ---
  gitea:
    image: gitea/gitea:1.21
    container_name: services_gitea
    restart: always
    depends_on:
      - db
    environment:
      - USER_UID=1000
      - USER_GID=1000
      - GITEA__database__DB_TYPE=mysql
      - GITEA__database__HOST=db:3306
      - GITEA__database__NAME=gitea
      - GITEA__database__USER=root
      - GITEA__database__PASSWD=\${DB_PASSWORD:-[REDACTED_DB_PASSWORD]}
    volumes:
      - gitea_data:/data
    ports:
      - "2222:22"

  # --- BOOKSTACK (DOCUMENTACIÓN) ---
  bookstack:
    image: lscr.io/linuxserver/bookstack:latest
    container_name: services_bookstack
    restart: always
    depends_on:
      - db
    environment:
      - PUID=1000
      - PGID=1000
      - TZ=America/Mexico_City
      - APP_URL=http://docs.institutional.local
      - APP_KEY=\${BOOKSTACK_APP_KEY:-[REDACTED_BOOKSTACK_APP_KEY]}
      - DB_HOST=db
      - DB_USER=root
      - DB_USERNAME=root
      - DB_PASS=\${DB_PASSWORD:-[REDACTED_DB_PASSWORD]}
      - DB_PASSWORD=\${DB_PASSWORD:-[REDACTED_DB_PASSWORD]}
      - DB_DATABASE=bookstack
    volumes:
      - bookstack_data:/config

  # --- HOMEPAGE (DASHBOARD) ---
  homepage:
    image: ghcr.io/gethomepage/homepage:latest
    container_name: homepage
    volumes:
      - ./config/homepage:/app/config
      - /var/run/docker.sock:/var/run/docker.sock:ro
    environment:
      HOMEPAGE_ALLOWED_HOSTS: institutional.local

volumes:
  db_data:
  nextcloud_data:
  gitea_data:
  bookstack_data:`
};

// ============================================================================
// 3. HOMELAB Y SERVICIOS PERSONALES (HOMELAB STACKS)
// ============================================================================

export const docker_7: StackData = {
  name: "Immich Media Server",
  title: "Immich Server",
  tag: "homelab",
  environment: "V-Net Labs",
  description: "Servidor auto-hospedado de copia de seguridad de fotos y videos (Alternativa a Google Photos) con base de datos vectorizada y motor de Machine Learning.",
  codeTitle: "docker-compose.yml",
  compose: `version: "3.8"

services:
  immich-server:
    container_name: immich_server
    image: ghcr.io/immich-app/immich-server:release
    restart: always
    environment:
      - DB_URL=postgres://\${DB_URL_USER:-casaos}:\${DB_URL_PASSWORD:-[REDACTED_DB_PASSWORD]}@database:5432/immich
      - IMMICH_MACHINE_LEARNING_URL=http://immich-machine-learning:3003
      - REDIS_HOSTNAME=redis
    volumes:
      - ./data/immich/upload:/usr/src/app/upload
    networks:
      - frontend_proxy
      - default
    depends_on:
      - database

  database:
    container_name: immich_postgres
    image: ghcr.io/immich-app/postgres:14-vectorchord0.4.3-pgvectors0.2.0
    restart: always
    environment:
      - POSTGRES_USER=\${DB_USER:-casaos}
      - POSTGRES_PASSWORD=\${DB_PASSWORD:-[REDACTED_DB_PASSWORD]}
      - POSTGRES_DB=immich
    volumes:
      - ./data/immich/pgdata:/var/lib/postgresql/data
    deploy:
      resources:
        limits:
          memory: 1000M
        reservations:
          memory: 256M

  immich-machine-learning:
    deploy:
      resources:
        limits:
          memory: 1024M
    container_name: immich_machine_learning
    image: ghcr.io/immich-app/immich-machine-learning:release
    restart: always
    volumes:
      - ./data/immich/model-cache:/cache

  redis:
    container_name: immich_redis
    image: redis:6.2-alpine
    restart: always

networks:
  frontend_proxy:
    external: true`
};

export const docker_8: StackData = {
  name: "OwnCloud Server Hub",
  title: "OwnCloud Server",
  tag: "homelab",
  environment: "V-Net Labs",
  description: "Nube de almacenamiento de archivos clásica estructurada con MariaDB y caché Redis bajo docker compose modular.",
  codeTitle: "docker-compose.yml",
  compose: `version: "3"

volumes:
  files:
    driver: local
  mysql:
    driver: local
  redis:
    driver: local

services:
  owncloud:
    image: owncloud/server:\${OWNCLOUD_VERSION}
    container_name: owncloud_server
    restart: always
    networks:
      - frontend_proxy
      - default
    depends_on:
      - mariadb
      - redis
    environment:
      - OWNCLOUD_DOMAIN=\${OWNCLOUD_DOMAIN}
      - OWNCLOUD_TRUSTED_DOMAINS=\${OWNCLOUD_TRUSTED_DOMAINS}
      - OWNCLOUD_DB_TYPE=mysql
      - OWNCLOUD_DB_NAME=owncloud
      - OWNCLOUD_DB_USERNAME=owncloud
      - OWNCLOUD_DB_PASSWORD=\${OWNCLOUD_DB_PASSWORD:-[REDACTED_PASSWORD]}
      - OWNCLOUD_DB_HOST=mariadb
      - OWNCLOUD_ADMIN_USERNAME=\${ADMIN_USERNAME}
      - OWNCLOUD_ADMIN_PASSWORD=\${ADMIN_PASSWORD}
      - OWNCLOUD_MYSQL_UTF8MB4=true
      - OWNCLOUD_REDIS_ENABLED=true
      - OWNCLOUD_REDIS_HOST=redis
    healthcheck:
      test: ["CMD", "/usr/bin/healthcheck"]
      interval: 30s
      timeout: 10s
      retries: 5
    volumes:
      - files:/mnt/data

  mariadb:
    image: mariadb:10.11
    container_name: owncloud_mariadb
    restart: always
    networks:
      - default
    environment:
      - MYSQL_ROOT_PASSWORD=\${DB_ROOT_PASSWORD:-[REDACTED_PASSWORD]}
      - MYSQL_USER=owncloud
      - MYSQL_PASSWORD=\${DB_PASSWORD:-[REDACTED_PASSWORD]}
      - MYSQL_DATABASE=owncloud
      - MARIADB_AUTO_UPGRADE=1
    command: ["--max-allowed-packet=128M", "--innodb-log-file-size=64M"]
    healthcheck:
      test: ["CMD", "mysqladmin", "ping", "-u", "root", "--password=\${DB_ROOT_PASSWORD:-[REDACTED_PASSWORD]}"]
      interval: 10s
      timeout: 5s
      retries: 5
    volumes:
      - mysql:/var/lib/mysql

  redis:
    image: redis:6
    container_name: owncloud_redis
    restart: always
    command: ["--databases", "1"]
    networks:
      - default
    healthcheck:
      test: ["CMD", "redis-cli", "ping"]
      interval: 10s
      timeout: 5s
      retries: 5
    volumes:
      - redis:/data

networks:
  frontend_proxy:
    external: true`
};

export const docker_9: StackData = {
  name: "MySQL Standalone Server",
  title: "MySQL Standalone",
  tag: "homelab",
  environment: "V-Net Labs",
  description: "Contenedor de base de datos MySQL 8.0 independiente para pruebas y experimentación local de bases de datos relacionales en homelab.",
  codeTitle: "docker-compose.yml",
  compose: `version: "3.8"

services:
  db:
    image: mysql:8.0
    container_name: mysql_container
    restart: always
    environment:
      MYSQL_ROOT_PASSWORD: \${DB_ROOT_PASSWORD:-[REDACTED_ROOT_PASSWORD]}
      MYSQL_DATABASE: \${DB_NAME:-vsynlo}
      MYSQL_USER: \${DB_USER:-vsynlo}
      MYSQL_PASSWORD: \${DB_PASSWORD:-[REDACTED_DB_PASSWORD]}
    networks:
      - frontend_proxy
      - default
    ports:
      - "3306:3306"
    volumes:
      - mysql_data:/var/lib/mysql

volumes:
  mysql_data:

networks:
  frontend_proxy:
    external: true`
};

export const docker_10: StackData = {
  name: "RustDesk Connection Server",
  title: "RustDesk Server",
  tag: "homelab",
  environment: "V-Net Labs",
  description: "Servidor de conexión y señalización propio para administración remota y soporte técnico utilizando RustDesk.",
  codeTitle: "docker-compose.yml",
  compose: `services:
  hbbs:
    container_name: hbbs
    image: rustdesk/rustdesk-server:latest
    command: hbbs
    volumes:
      - ./data:/root
    network_mode: "host"
    depends_on:
      - hbbr
    restart: unless-stopped
  hbbr:
    container_name: hbbr
    image: rustdesk/rustdesk-server:latest
    command: hbbr
    volumes:
      - ./data:/root
    network_mode: "host"
    restart: unless-stopped`
};

export const docker_11: StackData = {
  name: "FileBrowser File Manager",
  title: "FileBrowser",
  tag: "homelab",
  environment: "V-Net Labs",
  description: "Administrador de archivos basado en interfaz web ligero y rápido para navegar por directorios del Homelab.",
  codeTitle: "docker-compose.yml",
  compose: `services:
  filebrowser:
    image: filebrowser/filebrowser:latest
    container_name: filebrowser
    user: "1000:1000"
    command: -d /database/filebrowser.db -a 0.0.0.0 -p 80 -r /srv
    ports:
      - 18080:80
    volumes:
      - ./data/nube:/srv
      - ./data/filebrowser/filebrowser.db:/database/filebrowser.db
      - ./data/filebrowser/settings.json:/config/settings.json
    restart: unless-stopped`
};

export const docker_12: StackData = {
  name: "Gitea Server (Homelab Version)",
  title: "Gitea Homelab",
  tag: "homelab",
  environment: "V-Net Labs",
  description: "Servidor git auto-hospedado para repositorios de configuraciones personales en homelab, integrado con proxy reverso.",
  codeTitle: "docker-compose.yml",
  compose: `version: "3"

networks:
  gitea:
    external: false
  frontend_proxy:
    external: true

services:
  server:
    image: docker.gitea.com/gitea:1.25.4
    container_name: gitea
    environment:
      - USER_UID=1000
      - USER_GID=1000
    restart: always
    networks:
      - gitea
      - frontend_proxy
    volumes:
      - ./gitea:/data
      - /etc/timezone:/etc/timezone:ro
      - /etc/localtime:/etc/localtime:ro
    ports:
      - "222:22"`
};

export const docker_13: StackData = {
  name: "Uptime Kuma Monitor",
  title: "Uptime Kuma",
  tag: "homelab",
  environment: "V-Net Labs",
  description: "Herramienta de monitoreo auto-hospedada con interfaz intuitiva para rastrear el tiempo de actividad de servicios del Homelab.",
  codeTitle: "docker-compose.yml",
  compose: `services:
  uptime-kuma:
    image: louislam/uptime-kuma:2
    restart: unless-stopped
    volumes:
      - ./data:/app/data
    networks:
      - frontend_proxy

networks:
  frontend_proxy:
    external: true`
};

export const docker_14: StackData = {
  name: "Dashy Portal Dashboard",
  title: "Dashy Portal",
  tag: "homelab",
  environment: "V-Net Labs",
  description: "Lanzador de aplicaciones personalizable (Dashy) para agrupar enlaces a tus servicios personales expuestos en la red local.",
  codeTitle: "conf.yml",
  compose: `services:
  dashy:
    image: lissy93/dashy:latest
    container_name: dashy
    volumes:
      - ./conf.yml:/app/user-data/conf.yml
    ports:
      - 4005:8080
    restart: always`
};

export const docker_15: StackData = {
  name: "HomeAssistant Core Server",
  title: "HomeAssistant",
  tag: "homelab",
  environment: "V-Net Labs",
  description: "Servidor de automatización y domótica para el control de dispositivos del hogar mediante red host.",
  codeTitle: "docker-compose.yml",
  compose: `services:
  homeassistant:
    container_name: homeassistant
    image: "ghcr.io/home-assistant/home-assistant:stable"
    volumes:
      - ./data/homeassistant:/config
    restart: unless-stopped
    network_mode: host`
};

export const docker_16: StackData = {
  name: "Nginx Proxy Manager Routing Gateway",
  title: "NPM Gateway",
  tag: "homelab",
  environment: "V-Net Labs",
  description: "Servidor de proxy reverso Nginx Proxy Manager asignado a la interfaz de Tailscale para routing interno seguro de subdominios.",
  codeTitle: "docker-compose.yml",
  compose: `services:
  npm:
    image: 'jc21/nginx-proxy-manager:latest'
    container_name: nginx-proxy
    restart: unless-stopped
    ports:
      - '80:80'
      - '443:443'
      - '81:81'
      - '\${TAILSCALE_IP:-[REDACTED_TAILSCALE_IP]}:22:22'
    volumes:
      - ./data:/data
      - ./letsencrypt:/etc/letsencrypt
    networks:
      frontend_proxy:
        ipv4_address: 172.16.0.14

networks:
  frontend_proxy:
    external: true`
};

export const docker_17: StackData = {
  name: "AdGuard Home DNS AdBlocker",
  title: "AdGuard Home",
  tag: "homelab",
  environment: "V-Net Labs",
  description: "Servidor DNS recursivo privado con filtrado de anuncios a nivel de red, configurado sobre la interfaz segura de Tailscale.",
  codeTitle: "docker-compose.yml",
  compose: `services:
  adguardhome:
    image: adguard/adguardhome
    container_name: adguardhome
    restart: unless-stopped
    volumes:
      - ./workdir:/opt/adguardhome/work
      - ./confdir:/opt/adguardhome/conf
    networks:
      - frontend_proxy
    ports:
      - "\${TAILSCALE_IP:-[REDACTED_TAILSCALE_IP]}:53:53/tcp"
      - "\${TAILSCALE_IP:-[REDACTED_TAILSCALE_IP]}:53:53/udp"
      - "3002:3000/tcp"

networks:
  frontend_proxy:
    external: true`
};

export const homelabConfig = {
  moreDockerComposesDirectory: "/home/vsynlo/share/server/docker-composes"
};
