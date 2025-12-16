# Projecly
> A comprehensive full-stack solution for managing organizations, projects, and tasks with an elegant interface and seamless real-time synchronization.


## ✨ Feature Highlights

### 🏢 **Organization Hub**
Effortlessly create and oversee multiple organizations with distinct identifiers and comprehensive contact details. Every user is associated with their respective organization.

### 📂 **Project Control**
Manage your projects end-to-end with full CRUD operations. Monitor project status through three states: Active, On Hold, and Completed. Assign priority levels and track deadlines efficiently.

### ✅ **Task Workflow**
Utilize an intuitive Kanban board system featuring four workflow stages: To Do, In Progress, Review, and Done. Seamlessly move tasks across stages with drag-and-drop functionality.

### 💬 **Collaborative Comments**
Foster team communication by adding timestamped comments to individual tasks, enabling better collaboration and context sharing.

### 🎨 **Sleek Interface**
Experience a polished dark-themed interface featuring teal/cyan accents, glassmorphism design elements, and fluid animations for superior user engagement.

### 🔄 **Live Synchronization**
Enjoy automatic data refresh capabilities ensuring all projects and tasks reflect the latest changes instantly without manual page reloads.

### 🔍 **Smart Filtering**
Quickly locate specific projects using the integrated search functionality and status-based filters for enhanced productivity.

### 📊 **Insights Dashboard**
Access comprehensive analytics displaying project metrics including total count, active projects, completed initiatives, and task summaries.

---

## 📸 Visual Preview

![dashboard](/img/Dashboard.png)
![projects](/img/Projects.png)
![tasks](/img/Tasks.png)

---

## 🔧 Prerequisites

Ensure your development environment includes:

- [Node.js](https://nodejs.org/) - Version 14 or higher
- [npm](https://www.npmjs.com/) (v6+) or [Yarn](https://yarnpkg.com/) (v1+)
- [Python](https://www.python.org/) - Version 3.8 or higher
- [pip](https://pip.pypa.io/) - Python package installer

---

## 🏁 Installation Guide

### Step 1: Clone Repository

```bash
git clone https://github.com/
cd Projecly
```

### Step 2: Configure Backend (Django)

Navigate to backend folder:

```bash
cd Backend
```

Initialize virtual environment:

```bash
# Windows
python -m venv venv
venv\Scripts\activate

# macOS/Linux
python3 -m venv venv
source venv/bin/activate
```

Install required packages:

```bash
pip install -r requirements.txt
```

Execute database migrations:

```bash
python manage.py migrate
```

Launch Django server:

```bash
python manage.py runserver
```

🌐 Access GraphQL endpoint at: [http://localhost:8000/graphql/](http://localhost:8000/graphql/)

### Step 3: Configure Frontend (React)

Open new terminal and navigate to frontend:

```bash
cd frontend
```

Install dependencies:

```bash
npm install --legacy-peer-deps
```

Configure environment variables by creating `.env`:

```env
VITE_GRAPHQL_URL=http://localhost:8000/graphql/
```

Launch development server:

```bash
npm run dev
```

🌐 Access application at: [http://localhost:5173](http://localhost:5173)

### Step 4: Start Using

1. Navigate to [http://localhost:5173](http://localhost:5173) in your browser
2. Authenticate using your email and organization credentials
3. Begin managing your projects and tasks efficiently!

---

## 📂 Directory Structure

```
Project-Management-System/
├── Backend/                    # Django application
│   ├── core/                  # Configuration and settings
│   ├── projects/              # Project module (models, schema, views)
│   └── manage.py              # Django CLI tool
├── frontend/                  # React application
│   ├── src/
│   │   ├── components/        # Reusable UI components
│   │   ├── contexts/          # State management providers
│   │   ├── graphql/           # API queries and mutations
│   │   ├── pages/             # Route-based pages
│   │   └── types/             # TypeScript type definitions
│   └── package.json
└── README.md
```

---

## ⚙️ Configuration

### Frontend Environment Variables

Create a `.env` file in the frontend directory:

- `VITE_GRAPHQL_URL`: Backend GraphQL API URL (default: http://localhost:8000/graphql/)

### Backend Configuration

Backend settings are managed in `Backend/core/settings.py`:
- CORS configuration permits frontend requests from `http://localhost:5173`
- Database settings utilize SQLite for local development

---

## 📄 License

This project is open-source and available under the MIT License.

---


</div>