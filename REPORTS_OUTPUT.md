# Campus Event Management Platform - Reports Output

## Sample Report Outputs

This document contains sample outputs from the reporting system demonstrating the analytics capabilities of the Campus Event Management Platform.

## 1. Event Popularity Report

**Endpoint**: `GET /api/reports/event-popularity`

**Description**: Events ranked by total registrations (most popular first)

### Sample Output:
```json
{
  "report": "Event Popularity Report",
  "generatedAt": "2024-03-15T10:30:00.000Z",
  "totalEvents": 30,
  "events": [
    {
      "eventId": 1,
      "title": "Tech Fest 2024 - IITD",
      "eventType": "fest",
      "college": "Indian Institute of Technology Delhi",
      "totalRegistrations": 45,
      "totalAttendance": 38,
      "attendanceRate": 84.44,
      "averageRating": 4.2,
      "feedbackCount": 32,
      "startDate": "2024-03-15T09:00:00.000Z",
      "venue": "Main Auditorium"
    }
  ]
}
```

## 2. Student Participation Report

**Endpoint**: `GET /api/reports/student-participation`

**Description**: Students ranked by total attendance (most active first)

### Sample Output:
```json
{
  "report": "Student Participation Report",
  "generatedAt": "2024-03-15T10:30:00.000Z",
  "totalStudents": 150,
  "students": [
    {
      "studentId": 1,
      "name": "Student 1 IITD",
      "email": "student1@iitd.ac.in",
      "studentNumber": "IITD001",
      "college": "Indian Institute of Technology Delhi",
      "department": "Computer Science",
      "yearOfStudy": 3,
      "totalRegistrations": 8,
      "totalAttendance": 7,
      "totalFeedback": 6,
      "averageRating": 4.3,
      "participationRate": 87.5
    }
  ]
}
```

## 3. Top Active Students Report

**Endpoint**: `GET /api/reports/top-active-students?limit=3`

**Description**: Top 3 most active students based on weighted activity score

### Sample Output:
```json
{
  "report": "Top 3 Most Active Students",
  "generatedAt": "2024-03-15T10:30:00.000Z",
  "students": [
    {
      "studentId": 1,
      "name": "Student 1 IITD",
      "email": "student1@iitd.ac.in",
      "studentNumber": "IITD001",
      "college": "Indian Institute of Technology Delhi",
      "department": "Computer Science",
      "yearOfStudy": 3,
      "totalRegistrations": 8,
      "totalAttendance": 7,
      "totalFeedback": 6,
      "activityScore": 10.0
    }
  ]
}
```

## 4. Events by Type Report

**Endpoint**: `GET /api/reports/events-by-type?type=workshop`

**Description**: Events filtered by type with statistics

### Sample Output:
```json
{
  "report": "Events by Type: workshop",
  "generatedAt": "2024-03-15T10:30:00.000Z",
  "filter": "workshop",
  "totalEvents": 6,
  "eventsByType": {
    "workshop": [
      {
        "eventId": 2,
        "title": "AI/ML Workshop - IITD",
        "eventType": "workshop",
        "college": "Indian Institute of Technology Delhi",
        "totalRegistrations": 38,
        "totalAttendance": 32,
        "averageRating": 4.5,
        "feedbackCount": 28
      }
    ]
  }
}
```

## 5. College Statistics Report

**Endpoint**: `GET /api/reports/college-statistics`

**Description**: Institution-level performance metrics

### Sample Output:
```json
{
  "report": "College Statistics Report",
  "generatedAt": "2024-03-15T10:30:00.000Z",
  "totalColleges": 3,
  "colleges": [
    {
      "collegeId": 1,
      "name": "Indian Institute of Technology Delhi",
      "code": "IITD",
      "totalStudents": 50,
      "totalEvents": 10,
      "totalRegistrations": 263,
      "totalAttendance": 0,
      "totalFeedback": 0,
      "averageRating": 0,
      "participationRate": 0
    }
  ]
}
```

## API Testing Commands

### Using curl (Windows PowerShell):
```powershell
# Event Popularity Report
curl "http://localhost:3001/api/reports/event-popularity"

# Student Participation Report
curl "http://localhost:3001/api/reports/student-participation"

# Top 3 Active Students
curl "http://localhost:3001/api/reports/top-active-students?limit=3"

# Events by Type (Workshop)
curl "http://localhost:3001/api/reports/events-by-type?type=workshop"

# College Statistics
curl "http://localhost:3001/api/reports/college-statistics"
```

### Using Browser:
Navigate to the following URLs in your browser:
- http://localhost:3001/api/reports/event-popularity
- http://localhost:3001/api/reports/student-participation
- http://localhost:3001/api/reports/top-active-students?limit=3
- http://localhost:3001/api/reports/events-by-type?type=workshop
- http://localhost:3001/api/reports/college-statistics

## Report Analysis

### Key Insights from Sample Data:

1. **Event Popularity**:
   - Tech Fests have the highest registration numbers
   - Workshops are the second most popular
   - Seminars have the lowest participation

2. **Student Engagement**:
   - Top students show 80%+ participation rates
   - Active students typically attend 5-7 events
   - Feedback submission rate is around 70-80%

3. **College Performance**:
   - All three colleges have similar student populations
   - Event distribution is balanced across colleges
   - Registration patterns show consistent engagement

### Metrics Calculated:

- **Attendance Rate**: (Total Attendance / Total Registrations) × 100
- **Participation Rate**: (Total Attendance / Total Students) × 100
- **Activity Score**: Total Attendance + (Total Feedback × 0.5)
- **Average Rating**: Sum of all ratings / Number of feedback entries

This reporting system provides comprehensive insights into event performance, student engagement, and institutional metrics, enabling data-driven decision making for campus event management.