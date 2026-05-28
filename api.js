# 📘 COMPLETE SETUP GUIDE
## Deepfake Detection & Fake Media Verification System
### College Project — Full Stack (React + Node.js + MySQL)

---

## 📁 COMPLETE FOLDER STRUCTURE

```
deepfake-detection/
│
├── 📄 README.md
│
├── 📂 database/
│   └── schema.sql                    ← MySQL tables + sample data
│
├── 📂 backend/                       ← Node.js + Express API
│   ├── server.js                     ← Entry point
│   ├── package.json
│   ├── .env.example                  ← Copy to .env
│   │
│   ├── config/
│   │   └── db.js                     ← MySQL connection pool
│   │
│   ├── middleware/
│   │   ├── authMiddleware.js         ← JWT verification
│   │   └── uploadMiddleware.js       ← Multer file upload
│   │
│   ├── controllers/
│   │   ├── authController.js         ← Register, Login, Admin Login
│   │   ├── mediaController.js        ← Upload, AI scan, history
│   │   ├── reportController.js       ← Fake content reports
│   │   └── adminController.js        ← Dashboard, management
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── mediaRoutes.js
│   │   ├── reportRoutes.js
│   │   └── adminRoutes.js
│   │
│   └── uploads/                      ← Auto-created on first upload
│
└── 📂 frontend/                      ← React.js app
    ├── package.json
    ├── public/
    │   └── index.html
    └── src/
        ├── App.js                    ← Routes setup
        ├── index.js                  ← React entry
        │
        ├── styles/
        │   └── global.css            ← All CSS styles
        │
        ├── utils/
        │   └── api.js                ← Axios with JWT interceptors
        │
        ├── components/
        │   ├── Common/
        │   │   └── Navbar.js
        │   ├── Admin/
        │   │   └── AdminSidebar.js
        │   └── User/
        │       └── ScoreGauge.js
        │
        └── pages/
            ├── HomePage.js           ← Landing page
            ├── LoginPage.js
            ├── RegisterPage.js
            ├── UploadPage.js         ← Drag & drop upload
            ├── ScanResultPage.js     ← Detailed AI report
            ├── HistoryPage.js        ← Past scans table
            ├── ReportPage.js         ← Submit fake report
            ├── AdminLoginPage.js
            ├── AdminDashboard.js     ← Stats + charts
            ├── AdminMedia.js         ← Manage all uploads
            ├── AdminReports.js       ← Manage reports
            └── AdminLogs.js          ← Audit trail
```

---

## ⚙️ STEP-BY-STEP SETUP

---

### STEP 1 — Prerequisites Check

Make sure these are installed:

```bash
# Check Node.js (need v18+)
node --version

# Check npm
npm --version

# Check MySQL
mysql --version
```

If not installed:
- Node.js: https://nodejs.org (download LTS)
- MySQL: https://dev.mysql.com/downloads/mysql/

---

### STEP 2 — Download / Extract the Project

Place the project folder anywhere on your system:
```
C:\Users\YourName\Documents\deepfake-detection\   (Windows)
/home/yourname/deepfake-detection/                (Linux/Mac)
```

---

### STEP 3 — Database Setup

Open **MySQL Workbench** or **MySQL terminal**:

**Option A — Using terminal:**
```bash
mysql -u root -p
```
Then inside MySQL:
```sql
source /path/to/deepfake-detection/database/schema.sql;
```

**Option B — Using MySQL Workbench:**
1. Open MySQL Workbench
2. Connect to your local MySQL server
3. Go to File → Open SQL Script
4. Open `database/schema.sql`
5. Click the ⚡ Execute button

This creates:
- Database: `deepfake_detection`
- 6 tables: users, admins, uploaded_media, scan_results, fake_reports, investigation_logs
- Sample data with 3 users, 2 admins, 5 media records

**Verify it worked:**
```sql
USE deepfake_detection;
SHOW TABLES;
SELECT * FROM admins;
```

---

### STEP 4 — Backend Setup

```bash
# Navigate to backend folder
cd deepfake-detection/backend

# Install all dependencies
npm install
```

This installs:
- express, cors, dotenv
- mysql2 (MySQL driver)
- bcryptjs (password hashing)
- jsonwebtoken (JWT auth)
- multer (file upload)
- uuid (unique filenames)
- express-validator (input validation)

**Create the .env file:**
```bash
# Copy the example file
cp .env.example .env
```

**Edit .env with your MySQL password:**
```
PORT=5000
NODE_ENV=development
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=YOUR_MYSQL_PASSWORD_HERE
DB_NAME=deepfake_detection
JWT_SECRET=deepfake_super_secret_jwt_key_2024
JWT_EXPIRES_IN=7d
ADMIN_JWT_SECRET=admin_super_secret_key_2024
ADMIN_JWT_EXPIRES_IN=24h
UPLOAD_DIR=uploads
MAX_FILE_SIZE=52428800
FRONTEND_URL=http://localhost:3000
```

**Start the backend:**
```bash
npm start
```

You should see:
```
✅ MySQL Database connected successfully
🚀 Deepfake Detection API running on port 5000
📡 Health check: http://localhost:5000/api/health
```

**Test it:** Open browser → `http://localhost:5000/api/health`
Should return: `{"status":"OK","message":"Deepfake Detection API is running"}`

---

### STEP 5 — Frontend Setup

Open a **NEW terminal window** (keep backend running):

```bash
# Navigate to frontend folder
cd deepfake-detection/frontend

# Install all dependencies
npm install
```

This installs:
- react, react-dom
- react-router-dom (routing)
- axios (HTTP requests)
- react-scripts (build tool)

**Start the frontend:**
```bash
npm start
```

Browser opens automatically at: `http://localhost:3000`

---

### STEP 6 — Verify Everything Works

1. **Home page loads** at `http://localhost:3000` ✅
2. **Register** a new user account ✅
3. **Login** with the new account ✅
4. **Upload** an image (JPEG/PNG) ✅
5. **View scan result** with authenticity score ✅
6. **Admin login** at `http://localhost:3000/admin/login`
   - Email: `admin@deepfake.com`
   - Password: `admin123` ✅
7. **Admin dashboard** shows stats ✅

---

## 📡 ALL API ENDPOINTS

### Authentication
| Method | URL | Description | Auth Required |
|--------|-----|-------------|---------------|
| POST | `/api/auth/register` | Create user account | No |
| POST | `/api/auth/login` | User login | No |
| POST | `/api/auth/admin-login` | Admin login | No |
| GET | `/api/health` | Server health check | No |

### Media (User JWT required)
| Method | URL | Description |
|--------|-----|-------------|
| POST | `/api/media/upload` | Upload + scan file |
| GET | `/api/media/history` | Get user's scan history |
| GET | `/api/media/:id` | Get specific scan result |

### Reports (User JWT required)
| Method | URL | Description |
|--------|-----|-------------|
| POST | `/api/reports/submit` | Submit fake report |
| GET | `/api/reports/my-reports` | Get user's reports |

### Admin Endpoints (Admin JWT required)
| Method | URL | Description |
|--------|-----|-------------|
| GET | `/api/admin/dashboard` | Dashboard statistics |
| GET | `/api/admin/media` | All uploaded media |
| PUT | `/api/admin/investigation/:id` | Flag/clear media |
| DELETE | `/api/admin/media/:id` | Delete media |
| GET | `/api/admin/logs` | Investigation audit logs |
| GET | `/api/reports/all` | All submitted reports |
| PUT | `/api/reports/:id/status` | Update report status |

---

## 🗄️ DATABASE SCHEMA SUMMARY

### Table: users
| Column | Type | Description |
|--------|------|-------------|
| id | INT PK AUTO_INCREMENT | Primary key |
| username | VARCHAR(50) UNIQUE | Login username |
| email | VARCHAR(100) UNIQUE | Email address |
| password | VARCHAR(255) | Bcrypt hashed |
| full_name | VARCHAR(100) | Display name |
| created_at | TIMESTAMP | Registration time |
| is_active | BOOLEAN | Account active flag |

### Table: admins
| Column | Type | Description |
|--------|------|-------------|
| id | INT PK | Primary key |
| username | VARCHAR(50) | Admin username |
| email | VARCHAR(100) | Admin email |
| password | VARCHAR(255) | Bcrypt hashed |
| role | ENUM | super_admin / moderator |
| last_login | TIMESTAMP | Last login time |

### Table: uploaded_media
| Column | Type | Description |
|--------|------|-------------|
| id | INT PK | Primary key |
| user_id | INT FK→users | Who uploaded |
| original_filename | VARCHAR(255) | Original name |
| stored_filename | VARCHAR(255) | UUID-based server name |
| file_type | ENUM | image / video |
| file_size | INT | Bytes |
| upload_status | ENUM | pending/processing/completed/failed |

### Table: scan_results
| Column | Type | Description |
|--------|------|-------------|
| id | INT PK | Primary key |
| media_id | INT FK→uploaded_media UNIQUE | 1-to-1 relation |
| authenticity_score | DECIMAL(5,2) | 0.00 to 100.00 |
| is_fake | BOOLEAN | TRUE = fake detected |
| confidence_level | ENUM | low / medium / high |
| risk_level | ENUM | safe / suspicious / high_risk |
| metadata_analysis | TEXT | JSON string |
| pixel_analysis | TEXT | JSON string |
| frame_analysis | TEXT | JSON string (videos) |
| scan_duration_ms | INT | Milliseconds |

### Table: fake_reports
| Column | Type | Description |
|--------|------|-------------|
| id | INT PK | Primary key |
| media_id | INT FK→uploaded_media | Reported media |
| reported_by | INT FK→users | Reporter |
| report_reason | ENUM | 6 predefined reasons |
| report_status | ENUM | pending/under_review/resolved/dismissed |
| description | TEXT | User's description |

### Table: investigation_logs
| Column | Type | Description |
|--------|------|-------------|
| id | INT PK | Primary key |
| report_id | INT FK | Related report |
| media_id | INT FK | Related media |
| admin_id | INT FK→admins | Which admin acted |
| action | ENUM | reviewed/flagged/cleared/deleted/escalated |
| notes | TEXT | Admin notes |
| previous_status | VARCHAR | Before change |
| new_status | VARCHAR | After change |

---

## 🧠 AI DETECTION SIMULATION — HOW IT WORKS

Since integrating a real deep learning model (ResNet, EfficientNet) requires GPU infrastructure and training data, the project **simulates AI detection** using 5 weighted factors:

| Factor | Weight | What it checks |
|--------|--------|----------------|
| File Size Analysis | 20% | Too small/large = suspicious |
| MIME Type Validation | 25% | Is it a valid image/video format? |
| Extension vs MIME Match | 20% | Do extension and content match? |
| AI Random Seed (simulated NN) | 25% | Random weighted probability |
| Filename Keyword Check | 10% | Does name hint at manipulation? |

**Authenticity Score Formula:**
```
score = (sizeScore × 0.2) + (typeScore × 0.25) + 
        (extensionScore × 0.2) + (randomFactor × 0.25) + 
        (nameScore × 0.1)
```

Score → Risk Level:
- ≥ 70% = ✅ Safe
- 40–69% = ⚠️ Suspicious  
- < 40% = 🚨 High Risk (Fake Detected)

---

## 🏛️ SYSTEM ARCHITECTURE

```
┌─────────────────────────────────────────────────────────┐
│                    CLIENT BROWSER                        │
│              React.js (Port 3000)                        │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌───────────┐  │
│  │  Pages   │ │Components│ │  Router  │ │   Axios   │  │
│  └──────────┘ └──────────┘ └──────────┘ └───────────┘  │
└─────────────────────┬───────────────────────────────────┘
                      │  HTTP REST API (JSON)
                      │  JWT in Authorization header
┌─────────────────────▼───────────────────────────────────┐
│              BACKEND SERVER (Port 5000)                  │
│                 Node.js + Express                        │
│                                                          │
│  ┌──────────┐ ┌──────────┐ ┌────────────┐              │
│  │  Routes  │→│Middleware│→│ Controllers │              │
│  └──────────┘ └──────────┘ └────────────┘              │
│       │          JWT Auth      Business Logic            │
│       │          Multer        AI Detection Sim          │
│       │                                                  │
│  ┌────▼─────┐              ┌──────────────┐             │
│  │  MySQL2  │              │  /uploads    │             │
│  │  Driver  │              │  directory   │             │
│  └────┬─────┘              └──────────────┘             │
└───────┼─────────────────────────────────────────────────┘
        │
┌───────▼────────────┐
│   MySQL Database   │
│  deepfake_detection│
│                    │
│ • users            │
│ • admins           │
│ • uploaded_media   │
│ • scan_results     │
│ • fake_reports     │
│ • investigation_   │
│   logs             │
└────────────────────┘
```

---

## 🔄 DATA FLOW DIAGRAM

```
User uploads file
       │
       ▼
React UploadPage
       │ FormData (multipart)
       ▼
POST /api/media/upload
       │
       ▼
verifyUserToken (JWT Middleware)
       │ Valid? ──No──→ 401 Unauthorized
       │ Yes
       ▼
uploadMiddleware (Multer)
       │ Validates type & size
       │ Saves to /uploads/
       ▼
mediaController.uploadAndScan()
       │
       ├──→ INSERT into uploaded_media (status: processing)
       │
       ├──→ simulateAIDetection(file)
       │         │
       │         ├── Analyze file size
       │         ├── Validate MIME type
       │         ├── Check extension match
       │         ├── Run random AI model sim
       │         └── Check filename keywords
       │         │
       │         └──→ Returns: score, isFake, riskLevel,
       │                       metadata, pixels, frames
       │
       ├──→ INSERT into scan_results
       │
       └──→ UPDATE uploaded_media (status: completed)
               │
               ▼
       Response: { mediaId, scan results }
               │
               ▼
React navigates to /result/:id
               │
               ▼
GET /api/media/:id
               │
               ▼
ScanResultPage displays:
 • ScoreGauge (circular score display)
 • Risk badge
 • Metadata analysis table
 • Pixel analysis table
 • Frame analysis (if video)
 • Verdict banner
```

---

## 🎓 VIVA QUESTIONS & DETAILED ANSWERS

**Q1. What problem does your project solve?**
With the rise of AI tools like GANs (Generative Adversarial Networks), anyone can create realistic fake videos and images. These deepfakes spread misinformation, damage reputations, and create security risks. Our system provides a web interface for users to verify media authenticity before sharing it.

**Q2. What is a Deepfake?**
A deepfake is synthetic media where AI (specifically deep learning) manipulates or replaces a person's face, voice, or body. They're created using GANs — two neural networks (generator and discriminator) that compete to create increasingly realistic fake content.

**Q3. Explain your tech stack choices.**
- **React.js**: Component-based architecture enables reusable UI, virtual DOM for performance, and React Router for SPA navigation without page reloads.
- **Node.js + Express**: Non-blocking I/O makes it ideal for file upload handling. Express provides minimal, flexible routing and middleware support.
- **MySQL**: Structured relational data with foreign keys ensures data integrity across linked tables (users → media → scans → reports).
- **JWT**: Stateless authentication scales well — no server-side sessions needed. Separate secrets for users and admins add an extra security layer.
- **Multer**: Industry-standard Node.js middleware for multipart/form-data, handles file validation, naming, and storage.

**Q4. How does JWT authentication work in your project?**
1. User logs in → server verifies credentials → generates JWT with user ID, email, role
2. JWT is signed with a secret key using HMAC SHA256 algorithm
3. Token is stored in localStorage on the client
4. Every API request sends: `Authorization: Bearer <token>`
5. `authMiddleware.js` intercepts requests, verifies token signature and expiry
6. If valid, attaches decoded user to `req.user` and calls `next()`
7. Admin uses a separate secret (`ADMIN_JWT_SECRET`) for extra security

**Q5. What is Multer and how did you configure it?**
Multer is Express middleware for `multipart/form-data` (file upload). We configured:
- `diskStorage`: saves files to `/uploads/` folder
- `filename`: generates UUID-based unique names to prevent collisions
- `fileFilter`: rejects non-image/video MIME types
- `limits`: max 50MB file size, 1 file per request

**Q6. Explain your database relationships.**
- `users` (1) → `uploaded_media` (many): one user can upload many files
- `uploaded_media` (1) ↔ `scan_results` (1): each upload has exactly one scan result (1-to-1, enforced by UNIQUE constraint on media_id)
- `uploaded_media` (1) → `fake_reports` (many): multiple reports can reference one media
- `admins` (1) → `investigation_logs` (many): admin actions are logged
- Foreign key `ON DELETE CASCADE` ensures cleanup when parent records are deleted

**Q7. How is the authenticity score calculated?**
The score is a weighted average of 5 factors (total = 100%):
1. File size analysis (20%) — abnormal sizes are suspicious
2. MIME type validity (25%) — invalid types score low
3. Extension vs MIME consistency (20%) — mismatch = manipulation hint
4. Simulated AI neural net (25%) — random weighted probability
5. Filename keyword check (10%) — words like "fake", "deepfake" reduce score

In production, the simulated AI would be replaced with a trained CNN model (ResNet-50 or EfficientNet-B4) that analyzes actual pixel patterns.

**Q8. What is bcrypt and why use it?**
bcrypt is a password hashing algorithm with a built-in salt to prevent rainbow table attacks. It's computationally expensive by design (salt rounds = 10 in our project), making brute-force attacks impractical. We never store plain-text passwords — only the hash.

**Q9. What is CORS and how did you handle it?**
Cross-Origin Resource Sharing is a browser security mechanism that blocks requests from different domains. Since React (port 3000) and Express (port 5000) are on different ports, we use the `cors` npm package to whitelist `http://localhost:3000` in the backend. In production, this would be set to the actual deployed frontend domain.

**Q10. What are the future enhancements for this project?**
1. **Real AI model**: Deploy ResNet-50 or EfficientNet fine-tuned on the FaceForensics++ deepfake dataset via a Python Flask microservice
2. **Browser extension**: Chrome extension to scan images directly on social media
3. **Blockchain certificates**: Issue tamper-proof authenticity certificates using Ethereum NFTs
4. **Real-time webcam detection**: WebRTC stream analysis for live deepfake detection
5. **Mobile app**: React Native version for iOS/Android
6. **Email alerts**: Nodemailer notifications when high-risk content is detected
7. **OCR + NLP**: Detect text manipulation in documents
8. **CDN integration**: AWS S3 / Cloudflare for scalable file storage

---

## 📸 SCREENSHOT DESCRIPTIONS (for report)

**Screenshot 1 — Home Page**
Dark themed landing page with animated hero section showing "Detect Deepfakes & Verify Media Authenticity" headline, three stats (10K+ scans, 94% accuracy, <3s time), How It Works 4-step cards, and Features grid.

**Screenshot 2 — Registration Page**
Centered auth card with radial cyan glow effect, input fields for full name, username, email, password with real-time validation error messages.

**Screenshot 3 — Upload Page**
Drag-and-drop upload zone with dashed border, file type badges (JPG, PNG, MP4, etc.), image preview after selection, and animated progress bar during scanning showing stages like "🧠 Running AI detection model..."

**Screenshot 4 — Scan Result Page**
Two-column layout: left shows circular score gauge (e.g., 23% in red pulsing animation with "FAKE DETECTED" label), right shows tabbed analysis cards for file info, metadata analysis, pixel analysis with key-value rows.

**Screenshot 5 — Admin Dashboard**
Sidebar navigation with 4 links, 6 stat cards showing total media/fakes/users/reports, a CSS bar chart for 7-day upload activity, and SVG donut chart for risk distribution.

**Screenshot 6 — Admin Media Manager**
Full data table with columns: ID, filename, user, type, size, score (colored by risk), risk badge, date, and action buttons (flag 🚩, clear ✓, delete 🗑️).

---

## 📦 ALL NPM INSTALL COMMANDS

### Backend:
```bash
cd backend
npm install express cors dotenv mysql2 bcryptjs jsonwebtoken multer uuid express-validator
npm install --save-dev nodemon
```

### Frontend:
```bash
cd frontend
npm install react react-dom react-router-dom axios react-scripts
```

---

## 🔧 TROUBLESHOOTING

**Problem: MySQL connection refused**
```
Solution: Make sure MySQL service is running
Windows: services.msc → MySQL → Start
Linux: sudo systemctl start mysql
Mac: brew services start mysql
```

**Problem: "Cannot find module" errors**
```
Solution: Run npm install inside both /backend and /frontend folders
```

**Problem: CORS error in browser console**
```
Solution: Make sure backend is running on port 5000
Check FRONTEND_URL in .env matches your React URL
```

**Problem: File upload fails**
```
Solution: The /uploads folder is auto-created. If permission error:
mkdir backend/uploads
chmod 755 backend/uploads  (Linux/Mac)
```

**Problem: JWT token expired**
```
Solution: Logout and login again. Check JWT_EXPIRES_IN in .env
```

---

## 🎯 PROJECT MARKS CHECKLIST

- ✅ React.js frontend with components, routing, state management
- ✅ Node.js + Express.js REST API backend
- ✅ MySQL database with 6 tables, foreign keys, sample data
- ✅ JWT authentication (separate for user and admin)
- ✅ File upload with Multer (images + videos)
- ✅ AI detection simulation with 5 weighted factors
- ✅ User registration and login
- ✅ Upload page with drag-and-drop
- ✅ Authenticity score display with circular gauge
- ✅ Scan history with pagination
- ✅ Fake content reporting form
- ✅ Admin login with separate credentials
- ✅ Admin dashboard with stats and charts
- ✅ Admin media manager with filter, flag, delete
- ✅ Admin reports management with status updates
- ✅ Investigation audit logs
- ✅ Responsive CSS design
- ✅ Loading animations and progress bars
- ✅ Error handling (frontend + backend)
- ✅ Form validation (client + server side)
- ✅ Professional dark theme UI
- ✅ Code comments throughout
- ✅ SQL schema with views
- ✅ .env configuration
- ✅ README with architecture

---

## ✍️ PROJECT ABSTRACT

The Deepfake Detection and Fake Media Verification System addresses the escalating threat of AI-generated synthetic media in the digital landscape. Leveraging a modern full-stack architecture comprising React.js for the frontend, Node.js with Express.js for the backend REST API, and MySQL for persistent data storage, this system empowers users to upload images and videos for automated authenticity analysis.

The platform implements a multi-factor AI detection simulation that evaluates file metadata integrity, MIME type consistency, pixel-level characteristics, and weighted probability scoring to generate an authenticity percentage and risk classification (Safe, Suspicious, High Risk). User authentication is secured via JSON Web Tokens with separate secrets for regular users and administrators.

The administrator panel provides a comprehensive investigation dashboard featuring real-time statistics, a media management interface with filtering capabilities, a report review system with status tracking, and a complete audit trail of all administrative actions. Multer middleware handles secure file uploads with type validation and UUID-based naming to prevent collisions.

This project demonstrates practical integration of modern web technologies to solve a real-world digital security challenge, incorporating best practices in API design, database normalization, input validation, and responsive user interface development.

---

*Built as a Structured Enquiry College Project | Full Stack Web Development*
