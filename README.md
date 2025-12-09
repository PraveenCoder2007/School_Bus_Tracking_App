# Admin Portal

Production-ready React admin portal with role-based authentication using Firebase.

## Features

- Role-based authentication (SuperAdmin, Admin, Manager, Viewer)
- Dashboard with KPIs and charts
- User management with CRUD operations
- Settings page with profile, security, and notifications
- Responsive design with mobile support
- Firebase Authentication & Firestore integration

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## Default Test Users

Create users in Firebase Authentication and add role in Firestore:

```javascript
// In Firestore, create document in 'users' collection:
{
  name: "Admin User",
  email: "admin@example.com",
  role: "SuperAdmin",
  status: "Active",
  createdAt: new Date(),
  lastLogin: new Date()
}
```

## Role Permissions

- **SuperAdmin**: Full access to all features
- **Admin**: Access to users, analytics, reports
- **Manager**: Access to analytics only
- **Viewer**: Dashboard access only
