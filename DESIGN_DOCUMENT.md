# Campus Event Management Platform - Design Document

## 1. Project Overview

### Purpose
A comprehensive event management system for college campuses that allows administrators to create and manage events while enabling students to discover, register, and participate in these events.

### Scope
- **Admin Portal (Web)**: Event creation, management, and reporting
- **Student App (Mobile/Web)**: Event discovery, registration, and feedback
- **Reporting System**: Analytics and insights for event performance

### Scale Assumptions
- ~50 colleges
- ~500 students per college
- ~20 events per semester per college
- Total: 25,000 students, 1,000 events per semester

## 2. Data to Track

### Core Entities
1. **Colleges**: Institution information
2. **Admins**: College staff managing events
3. **Students**: Event participants
4. **Events**: Campus activities and programs
5. **Registrations**: Student event sign-ups
6. **Attendance**: Event participation tracking
7. **Feedback**: Student event ratings and comments

### Key Metrics
- Event registration counts
- Attendance rates
- Feedback scores (1-5 scale)
- Student participation patterns
- College performance metrics

## 3. Database Schema

### Entity Relationship Diagram

```
┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│   College   │    │    Admin    │    │   Student   │
├─────────────┤    ├─────────────┤    ├─────────────┤
│ id (PK)     │    │ id (PK)     │    │ id (PK)     │
│ name        │◄───┤ collegeId   │    │ name        │
│ code        │    │ name        │    │ email       │
│ address     │    │ email       │    │ studentId   │
└─────────────┘    │ password    │    │ collegeId   │
                   └─────────────┘    │ department  │
                                      │ yearOfStudy │
┌─────────────┐                       └─────────────┘
│    Event    │                              │
├─────────────┤                              │
│ id (PK)     │                              │
│ title       │                              │
│ description │                              │
│ eventType   │                              │
│ startDate   │                              │
│ endDate     │                              │
│ venue       │                              │
│ maxParticipants│                           │
│ collegeId   │                              │
│ adminId     │                              │
└─────────────┘                              │
       │                                     │
       │                                     │
┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│Registration │    │ Attendance  │    │  Feedback   │
├─────────────┤    ├─────────────┤    ├─────────────┤
│ id (PK)     │    │ id (PK)     │    │ id (PK)     │
│ studentId   │    │ studentId   │    │ studentId   │
│ eventId     │    │ eventId     │    │ eventId     │
│ registeredAt│    │ checkedInAt │    │ rating      │
│ status      │    │ status      │    │ comment     │
└─────────────┘    └─────────────┘    └─────────────┘
```

### Table Specifications

#### Colleges
- **id**: Primary key
- **name**: College name
- **code**: Unique college code (e.g., "IITD")
- **address**: College address

#### Admins
- **id**: Primary key
- **name**: Admin full name
- **email**: Unique email address
- **password**: Hashed password
- **collegeId**: Foreign key to College

#### Students
- **id**: Primary key
- **name**: Student full name
- **email**: Unique email address
- **password**: Hashed password
- **studentId**: Unique student number
- **collegeId**: Foreign key to College
- **department**: Student's department
- **yearOfStudy**: Academic year (1-5)

#### Events
- **id**: Primary key
- **title**: Event title
- **description**: Event description
- **eventType**: Type (hackathon, workshop, tech_talk, fest, seminar)
- **startDate**: Event start date/time
- **endDate**: Event end date/time
- **venue**: Event location
- **maxParticipants**: Maximum capacity
- **registrationDeadline**: Registration cutoff
- **collegeId**: Foreign key to College
- **adminId**: Foreign key to Admin
- **status**: Event status (active, cancelled, completed)

#### Registrations
- **id**: Primary key
- **studentId**: Foreign key to Student
- **eventId**: Foreign key to Event
- **registeredAt**: Registration timestamp
- **status**: Registration status (registered, cancelled)

#### Attendance
- **id**: Primary key
- **studentId**: Foreign key to Student
- **eventId**: Foreign key to Event
- **checkedInAt**: Check-in timestamp
- **status**: Attendance status (present, absent)

#### Feedback
- **id**: Primary key
- **studentId**: Foreign key to Student
- **eventId**: Foreign key to Event
- **rating**: Rating (1-5)
- **comment**: Optional feedback text
- **submittedAt**: Feedback timestamp

## 4. API Design

### Authentication Endpoints
```
POST /api/auth/admin/login
POST /api/auth/student/login
```

### Public Endpoints
```
GET /api/colleges
GET /api/events
```

### Admin Endpoints
```
GET /api/admin/events
POST /api/admin/events
PUT /api/admin/events/:id
DELETE /api/admin/events/:id
GET /api/admin/registrations/:eventId
GET /api/admin/attendance/:eventId
```

### Student Endpoints
```
GET /api/student/events
POST /api/student/events/:id/register
POST /api/student/events/:id/checkin
POST /api/student/events/:id/feedback
```

### Reporting Endpoints
```
GET /api/reports/event-popularity
GET /api/reports/student-participation
GET /api/reports/top-active-students?limit=3
GET /api/reports/events-by-type?type=workshop
GET /api/reports/college-statistics
```

## 5. Workflows

### Event Registration Workflow
```
1. Student browses events
2. Student selects event
3. Student registers for event
4. System validates registration
5. Confirmation sent to student
6. Event admin notified of registration
```

### Attendance Tracking Workflow
```
1. Student arrives at event
2. Student checks in via app
3. System records attendance
4. Admin can view attendance list
5. Reports updated with attendance data
```

### Feedback Collection Workflow
```
1. Event concludes
2. Student receives feedback request
3. Student submits rating and comment
4. System aggregates feedback
5. Admin views feedback reports
```

## 6. Assumptions & Edge Cases

### Assumptions
- Each college has unique event IDs (collegeId + eventId combination)
- Students can only register for events at their own college
- Event capacity is enforced at registration time
- Attendance can only be marked during event time window
- Feedback can be submitted after event completion

### Edge Cases Handled
- **Duplicate Registrations**: Prevented by unique constraint
- **Event Cancellation**: Status field tracks cancelled events
- **Capacity Overflow**: Registration rejected if at capacity
- **Missing Feedback**: Optional field, reports handle null values
- **Late Registration**: Registration deadline enforcement
- **No-Show Students**: Attendance tracking distinguishes registered vs attended

### Data Separation Strategy
- **Approach**: Single database with college-based data isolation
- **Event ID Strategy**: Global unique IDs with collegeId foreign key
- **Benefits**: 
  - Cross-college analytics possible
  - Centralized reporting
  - Easier maintenance
- **Security**: College-based access controls

## 7. Technology Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: SQLite (development) / PostgreSQL (production)
- **Authentication**: JWT tokens
- **Validation**: Express-validator

### Frontend
- **Admin Portal**: HTML/CSS/JavaScript (vanilla)
- **Student App**: HTML/CSS/JavaScript (mobile-responsive)
- **Styling**: Bootstrap CSS framework

### Development Tools
- **Version Control**: Git
- **Package Manager**: npm
- **Testing**: Manual testing with sample data

## 8. Security Considerations

### Authentication
- Password hashing with bcrypt
- JWT token-based session management
- Role-based access control (admin vs student)

### Data Protection
- Input validation and sanitization
- SQL injection prevention
- CORS configuration for API access

### Privacy
- Student data isolation by college
- Admin access limited to own college data
- Secure password storage

## 9. Performance Considerations

### Database Optimization
- Indexed foreign keys for fast joins
- Pagination for large result sets
- Efficient query patterns for reports

### Scalability
- Stateless API design
- Horizontal scaling capability
- Database connection pooling

### Caching Strategy
- API response caching for reports
- Static asset caching
- Session token caching

## 10. Deployment Architecture

### Development Environment
- Local SQLite database
- Single server setup
- File-based data storage

### Production Considerations
- PostgreSQL database
- Load balancer for multiple instances
- CDN for static assets
- Environment-based configuration

## 11. Monitoring & Analytics

### Key Metrics
- API response times
- Database query performance
- User engagement rates
- Event success metrics

### Logging
- Application logs for debugging
- Access logs for security
- Error tracking and alerting

## 12. Future Enhancements

### Planned Features
- Real-time notifications
- Mobile app (React Native)
- Advanced analytics dashboard
- Integration with college systems
- Multi-language support
- Event recommendation engine

### Scalability Improvements
- Microservices architecture
- Event-driven architecture
- Advanced caching strategies
- Database sharding