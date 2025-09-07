# Campus Event Management Platform

## Project Understanding

This project implements a comprehensive event management system designed for college campuses. The system addresses the need for efficient event organization, student engagement tracking, and administrative oversight in educational institutions.

### Core Problem Solved
Colleges often struggle with manual event management processes, leading to poor student participation tracking, inefficient feedback collection, and lack of data-driven insights for event planning. This platform digitizes and streamlines the entire event lifecycle from creation to post-event analysis.

### Key Value Propositions
1. **Centralized Event Management**: Admins can create, manage, and track events from a single platform
2. **Student Engagement**: Easy event discovery and registration process for students
3. **Data-Driven Insights**: Comprehensive reporting system for event performance analysis
4. **Scalable Architecture**: Designed to handle multiple colleges with thousands of students

## System Architecture

The platform consists of three main components:

### 1. Admin Portal (Web Application)
- **Purpose**: Event creation, management, and analytics
- **Users**: College staff and administrators
- **Key Features**: 
  - Event CRUD operations
  - Registration management
  - Attendance tracking
  - Comprehensive reporting dashboard

### 2. Student Application (Web/Mobile)
- **Purpose**: Event discovery and participation
- **Users**: College students
- **Key Features**:
  - Event browsing and filtering
  - Registration and check-in
  - Feedback submission
  - Personal event history

### 3. Backend API
- **Purpose**: Data management and business logic
- **Technology**: Node.js with Express.js
- **Database**: SQLite for development, PostgreSQL for production
- **Key Features**:
  - RESTful API design
  - Authentication and authorization
  - Data validation and security
  - Comprehensive reporting endpoints

## Technical Implementation

### Database Design
The system uses a relational database with the following core entities:
- **Colleges**: Institution information
- **Admins**: College staff managing events
- **Students**: Event participants
- **Events**: Campus activities and programs
- **Registrations**: Student event sign-ups
- **Attendance**: Event participation tracking
- **Feedback**: Student ratings and comments

### API Architecture
RESTful API design with clear separation of concerns:
- Authentication endpoints for secure access
- Public endpoints for event discovery
- Admin-specific endpoints for management functions
- Student-specific endpoints for participation
- Reporting endpoints for analytics

### Security Implementation
- JWT-based authentication
- Password hashing with bcrypt
- Role-based access control
- Input validation and sanitization
- CORS configuration for cross-origin requests

## Key Features Implemented

### Event Management
- Create events with detailed information (title, description, type, dates, venue, capacity)
- Support for multiple event types (hackathons, workshops, tech talks, fests, seminars)
- Registration deadline management
- Event status tracking (active, cancelled, completed)

### Student Engagement
- Event browsing with filtering capabilities
- Registration system with capacity management
- Check-in functionality for attendance tracking
- Feedback collection with rating system (1-5 scale)

### Reporting System
- **Event Popularity Report**: Events ranked by registration count
- **Student Participation Report**: Individual student engagement metrics
- **Top Active Students**: Most engaged students based on attendance and feedback
- **Events by Type**: Filtered reports by event category
- **College Statistics**: Institution-level performance metrics

### Data Analytics
- Attendance rate calculations
- Average feedback scores
- Participation rate analysis
- Cross-college performance comparison

## Project Structure

```
Campus Event Management Platform/
├── backend/                    # Backend API server
│   ├── simple-server.js       # Main server file
│   ├── simple-seed.js         # Database seeding script
│   ├── simple-db.json         # Sample database
│   └── package.json           # Backend dependencies
├── admin-portal/              # Admin web interface
│   └── simple-admin.html      # Admin dashboard
├── student-app/               # Student web interface
│   └── simple-student.html    # Student application
├── DESIGN_DOCUMENT.md         # Comprehensive design documentation
├── REPORTS_OUTPUT.md          # Sample report outputs
├── start-project.bat          # Windows startup script
└── README.md                  # This file
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm (Node Package Manager)
- Modern web browser

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Campus-Event-Management-Platform
   ```

2. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Generate sample data**
   ```bash
   node simple-seed.js
   ```

4. **Start the backend server**
   ```bash
   node simple-server.js
   ```

5. **Access the applications**
   - Admin Portal: Open `admin-portal/simple-admin.html` in browser
   - Student App: Open `student-app/simple-student.html` in browser
   - API Health Check: http://localhost:3001/health

### Quick Start (Windows)
Run the `start-project.bat` file to automatically:
- Generate sample data
- Start the backend server
- Open both web applications

## Usage Guide

### For Administrators
1. **Login**: Use admin credentials (admin@iitd.ac.in / admin123)
2. **View Events**: See all events with registration and attendance statistics
3. **Create Events**: Add new events with detailed information
4. **Monitor Registrations**: Track student sign-ups and capacity
5. **Generate Reports**: Access comprehensive analytics and insights

### For Students
1. **Login**: Use student credentials (student1@iitd.ac.in / student123)
2. **Browse Events**: View available events with filtering options
3. **Register**: Sign up for events of interest
4. **Check-in**: Mark attendance at events
5. **Provide Feedback**: Rate and comment on attended events

## Sample Data

The system includes comprehensive sample data:
- **3 Colleges**: IIT Delhi, NIT Karnataka, BITS Pilani
- **150 Students**: 50 students per college across different departments
- **30 Events**: 10 events per college covering all event types
- **789 Registrations**: Realistic registration patterns
- **Test Credentials**: Pre-configured admin and student accounts

## API Documentation

### Authentication
- `POST /api/auth/admin/login` - Admin login
- `POST /api/auth/student/login` - Student login

### Public Endpoints
- `GET /api/colleges` - List all colleges
- `GET /api/events` - List all events

### Reporting Endpoints
- `GET /api/reports/event-popularity` - Event popularity report
- `GET /api/reports/student-participation` - Student participation report
- `GET /api/reports/top-active-students?limit=3` - Top active students
- `GET /api/reports/events-by-type?type=workshop` - Events by type
- `GET /api/reports/college-statistics` - College statistics

## Testing the System

### Manual Testing Scenarios
1. **Admin Login and Event Management**
   - Login with admin credentials
   - View existing events and statistics
   - Create a new event
   - Monitor registrations

2. **Student Registration and Participation**
   - Login with student credentials
   - Browse and filter events
   - Register for an event
   - Check attendance and provide feedback

3. **Reporting and Analytics**
   - Access various report endpoints
   - Verify data accuracy
   - Test filtering and sorting

### Sample Test Credentials
- **Admin**: admin@iitd.ac.in / admin123
- **Student**: student1@iitd.ac.in / student123

## Performance Considerations

### Scalability Design
- Stateless API architecture for horizontal scaling
- Efficient database queries with proper indexing
- Pagination for large datasets
- Caching strategies for frequently accessed data

### Data Management
- College-based data isolation
- Efficient foreign key relationships
- Optimized query patterns for reports
- Proper error handling and validation

## Security Features

### Authentication & Authorization
- JWT token-based authentication
- Role-based access control (admin vs student)
- Secure password storage with bcrypt hashing
- Session management and token expiration

### Data Protection
- Input validation and sanitization
- SQL injection prevention
- CORS configuration for API security
- Secure API endpoint design

## Future Enhancements

### Planned Features
- Real-time notifications for event updates
- Mobile app development (React Native)
- Advanced analytics dashboard with charts
- Integration with college management systems
- Multi-language support for international colleges
- Event recommendation engine based on student preferences

### Technical Improvements
- Microservices architecture for better scalability
- Event-driven architecture for real-time updates
- Advanced caching with Redis
- Database sharding for large-scale deployment
- Automated testing suite
- CI/CD pipeline implementation

## Troubleshooting

### Common Issues
1. **Server not starting**: Check if port 3001 is available
2. **Database errors**: Ensure simple-db.json exists and is valid
3. **Login issues**: Verify credentials and check browser console
4. **API errors**: Check server logs and network connectivity

### Debug Mode
- Check browser developer console for client-side errors
- Monitor server console for backend errors
- Verify API endpoints with health check: http://localhost:3001/health

## Contributing

This project demonstrates a complete event management system with:
- Clean, maintainable code structure
- Comprehensive documentation
- Realistic sample data
- Working prototype with all core features
- Detailed design documentation
- Sample report outputs

The implementation showcases understanding of:
- Full-stack web development
- Database design and relationships
- API design and security
- User experience considerations
- Reporting and analytics
- System architecture and scalability

## License

This project is created for educational and demonstration purposes as part of a technical assessment.