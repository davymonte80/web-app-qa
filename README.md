# Web App QA - Full Stack Application

A modern full-stack web application with Next.js frontend and Django REST API backend, featuring authentication, user management, and photo album functionality.

## Features

- **Authentication System**: Secure login/logout with NextAuth.js
- **User Management**: View and manage user profiles
- **Photo Albums**: Browse and search photo albums
- **Photo Gallery**: View and organize photos
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Dark Mode Support**: Built-in theme switching
- **API Integration**: RESTful API with JWT authentication
- **Testing Suite**: Comprehensive manual and automated tests
- **Performance Monitoring**: Built-in performance testing

## Architecture

This application follows a modern full-stack architecture:

### Frontend (Next.js 15)

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Authentication**: NextAuth.js
- **State Management**: React hooks
- **Testing**: Playwright for E2E testing

### Backend (Django REST)

- **Framework**: Django 5.2 with Django REST Framework
- **Authentication**: JWT tokens with Simple JWT
- **Database**: PostgreSQL
- **Caching**: Redis
- **API Documentation**: Swagger/OpenAPI
- **Testing**: pytest with Django test framework

## Prerequisites

- **Node.js** 18+ and npm
- **Python** 3.11+
- **PostgreSQL** 13+
- **Redis** 6+ (for caching)
- **Git**

## Installation

### 1. Clone the Repository

```bash
git clone <https://github.com/davymonte80/web-app-qa.git>
cd web-app-qa
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Create environment file
cp .env.example .env
# Edit .env with your configuration

# Run migrations
python manage.py migrate

# Create superuser (optional)
python manage.py createsuperuser

# Start development server
python manage.py runserver
```

### 3. Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Create environment file
cp .env.example .env.local
# Edit .env.local with your configuration

# Start development server
npm run dev
```

### 4. Environment Configuration

#### Backend (.env)

```env
DEBUG=True
SECRET_KEY=your-secret-key-here
DATABASE_URL=postgresql://user:password@localhost:5432/webappqa
REDIS_URL=redis://localhost:6379/0
ALLOWED_HOSTS=localhost,127.0.0.1
CORS_ORIGIN_WHITELIST=http://localhost:3000
```

#### Frontend (.env.local)

```env
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-nextauth-secret-here
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

## 🚀 Running the Application

### Development Mode

```bash
# Terminal 1: Backend
cd backend && python manage.py runserver

# Terminal 2: Frontend
cd frontend && npm run dev
```

### Production Mode

```bash
# Build and start frontend
cd frontend
npm run build
npm start

# Start backend with gunicorn
cd backend
gunicorn --config gunicorn.conf.py core.wsgi
```

## 🧪 Testing

### Manual Testing

Comprehensive test cases are documented in `tests/manual/TEST_CASES.md`. These include:

- Authentication flows
- Navigation testing
- API endpoint testing
- User interaction testing

### Automated Testing

#### Frontend Tests (Playwright)

```bash
cd frontend
npx playwright test --headed  # Run tests with browser UI
npx playwright test            # Run headless tests
```

#### Backend Tests (pytest)

```bash
cd backend
python manage.py test
pytest --cov=. --cov-report=html  # With coverage report
```

#### API Tests

```bash
cd tests/api
python -m pytest api_tests.py -v
```

### Performance Testing

```bash
cd tests/performance
python performance_tests.py
```

## 📁 Project Structure

```
web-app-qa/
├── backend/                 # Django REST API
│   ├── core/               # Django project settings
│   ├── api/                # API endpoints
│   ├── requirements.txt    # Python dependencies
│   └── manage.py          # Django management script
├── frontend/               # Next.js application
│   ├── app/               # Next.js app router pages
│   ├── components/        # Reusable React components
│   ├── lib/               # Utility functions
│   ├── package.json       # Node.js dependencies
│   └── playwright.config.js # E2E testing config
├── tests/                 # Testing suite
│   ├── manual/           # Manual test cases
│   ├── automation/       # Automated tests
│   ├── api/              # API tests
│   └── performance/      # Performance tests
├── .gitignore            # Git ignore rules
└── README.md            # This file
```

## 🔌 API Endpoints

### Authentication

- `POST /api/token/` - Obtain JWT token
- `POST /api/token/refresh/` - Refresh JWT token

### Users

- `GET /api/users/` - List all users
- `GET /api/users/{id}/` - Get user details

### Albums

- `GET /api/albums/` - List all albums
- `GET /api/albums/{id}/` - Get album details

### Photos

- `GET /api/photos/` - List all photos
- `GET /api/photos/{id}/` - Get photo details

## 🔐 Security Features

- **JWT Authentication**: Secure token-based authentication
- **CORS Protection**: Configured CORS policies
- **Environment Variables**: Sensitive data stored in environment files
- **Input Validation**: Comprehensive form validation
- **SQL Injection Protection**: Django ORM with parameterized queries
- **XSS Protection**: React's built-in XSS protection

## 🎨 Frontend Features

- **Modern UI**: Clean, responsive design with Tailwind CSS
- **Dark Mode**: System preference detection and manual toggle
- **Loading States**: Proper loading indicators for better UX
- **Error Handling**: User-friendly error messages
- **TypeScript**: Full type safety throughout the application
- **Component Architecture**: Reusable, maintainable components

## 🗄️ Database Schema

The application uses PostgreSQL with the following main models:

- **User**: Extended Django user model
- **Album**: Photo albums with metadata
- **Photo**: Individual photos with EXIF data
- **UserProfile**: Additional user information

## 🚀 Deployment

### Docker Deployment

```bash
# Build and run with Docker Compose
docker-compose up --build
```

### Production Checklist

- [ ] Set DEBUG=False in Django settings
- [ ] Configure production database
- [ ] Set up SSL certificates
- [ ] Configure reverse proxy (nginx)
- [ ] Set up monitoring and logging
- [ ] Configure backup strategy

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Follow PEP 8 for Python code
- Use TypeScript for frontend code
- Write tests for new features
- Update documentation as needed
- Use meaningful commit messages

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you encounter any issues:

1. Check the [bug reports](tests/BUG_REPORTS.md) for known issues
2. Review the test cases in [TEST_CASES.md](tests/manual/TEST_CASES.md)
3. Check the browser console for JavaScript errors
4. Verify your environment configuration

## 🔄 Version History

- **v1.0.0**: Initial release with authentication and basic functionality
- **v1.1.0**: Added photo album features
- **v1.2.0**: Enhanced UI/UX with dark mode support

## 📞 Contact

For questions or support, please contact the development team or create an issue in the repository.

---

**Note**: This application is designed for educational and testing purposes. Make sure to configure proper security settings before deploying to production.
