# Intern Portal

A centralized portal for managing intern details, queries, discussions, stipends, and payroll with role-based access control.

## 🚀 Tech Stack

- **Frontend**: React + Vite + TypeScript
- **UI Components**: shadcn/ui + Tailwind CSS
- **Routing**: React Router DOM
- **Icons**: Lucide React

## 📋 Features

### User Roles
- **Intern**: View own profile, raise requests, track payroll
- **HR**: Manage all interns, handle requests, update stipends
- **Manager**: View mentees, log discussions, track action items
- **Finance**: Process and track payroll
- **Admin**: Full system access, settings, audit logs

### Core Modules
1. **Dashboard** - Role-based overview with stats and quick actions
2. **Intern Management** - Add, edit, view intern profiles
3. **Requests & Queries** - Raise, track, and resolve requests
4. **Discussion Logs** - Record discussions with action items
5. **Stipend Management** - Track stipend changes with history
6. **Payroll Tracking** - Monthly payroll status and processing

## 🛠️ Development

### Prerequisites
- Node.js 18+
- npm or yarn

### Setup
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Demo Credentials
| Role    | Email                | Password   |
|---------|---------------------|------------|
| Intern  | intern@company.com  | intern123  |
| HR      | hr@company.com      | hr123      |
| Manager | manager@company.com | manager123 |
| Finance | finance@company.com | finance123 |
| Admin   | admin@company.com   | admin123   |

## 📁 Project Structure

```
src/
├── components/
│   ├── ui/              # shadcn/ui components
│   ├── layout/          # Header, Sidebar, MainLayout
│   └── ProtectedRoute.tsx
├── pages/
│   ├── auth/            # Login page
│   ├── dashboard/       # Role-based dashboard
│   ├── interns/         # Intern management
│   ├── requests/        # Request & queries
│   ├── discussions/     # Discussion logs
│   ├── stipends/        # Stipend management
│   └── payroll/         # Payroll tracking
├── hooks/
│   └── useAuth.tsx      # Auth context & hooks
├── lib/
│   ├── utils.ts         # Utility functions
│   └── mockData.ts      # Mock data for development
├── types/
│   └── index.ts         # TypeScript type definitions
├── App.tsx              # Main app with routing
└── main.tsx             # Entry point
```

## 🚢 Deployment

This project is designed for deployment on **Railway.com**:

1. Push code to GitHub
2. Connect GitHub repo to Railway
3. Railway will auto-detect Vite and deploy

### Environment Variables
(To be added when backend is implemented)

## 📝 Roadmap

### Phase 1 (Current) - Frontend ✅
- [x] Project setup with Vite + TypeScript
- [x] shadcn/ui components integration
- [x] Role-based authentication (mock)
- [x] All feature pages with UI

### Phase 2 - Backend (Next)
- [ ] Express.js API server
- [ ] Prisma ORM with PostgreSQL
- [ ] JWT authentication
- [ ] CRUD endpoints for all entities

### Phase 3 - Integration
- [ ] Connect frontend to backend API
- [ ] Railway PostgreSQL database
- [ ] Full deployment

## 📄 License

MIT
