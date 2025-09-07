const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3001;

// Load database
let db = {};
try {
  const dbPath = path.join(__dirname, 'simple-db.json');
  if (fs.existsSync(dbPath)) {
    db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
    console.log('📊 Database loaded successfully');
  } else {
    console.log('⚠️  Database not found. Run: node simple-seed.js');
  }
} catch (error) {
  console.error('❌ Error loading database:', error.message);
}

// Middleware
app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    message: 'Campus Events API is running!'
  });
});

// Sample data endpoints
app.get('/api/colleges', (req, res) => {
  res.json({ colleges: db.colleges || [] });
});

app.get('/api/events', (req, res) => {
  const events = (db.events || []).map(event => {
    const registrations = (db.registrations || []).filter(r => r.eventId === event.id);
    const attendance = (db.attendance || []).filter(a => a.eventId === event.id);
    
    return {
      ...event,
      _count: {
        registrations: registrations.length,
        attendance: attendance.length
      }
    };
  });
  
  res.json({ events });
});

// Simple auth endpoints
app.post('/api/auth/admin/login', (req, res) => {
  const { email, password } = req.body;
  
  const admin = (db.admins || []).find(a => a.email === email && a.password === password);
  
  if (admin) {
    const college = (db.colleges || []).find(c => c.id === admin.collegeId);
    res.json({
      message: 'Login successful',
      token: 'fake-jwt-token-admin',
      user: {
        id: admin.id,
        name: admin.name,
        email: admin.email,
        role: 'admin',
        college: college
      }
    });
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});

app.post('/api/auth/student/login', (req, res) => {
  const { email, password } = req.body;
  
  const student = (db.students || []).find(s => s.email === email && s.password === password);
  
  if (student) {
    const college = (db.colleges || []).find(c => c.id === student.collegeId);
    res.json({
      message: 'Login successful',
      token: 'fake-jwt-token-student',
      user: {
        id: student.id,
        name: student.name,
        email: student.email,
        studentId: student.studentId,
        role: 'student',
        college: college
      }
    });
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});

// Admin endpoints
app.get('/api/admin/events', (req, res) => {
  const events = (db.events || []).map(event => {
    const registrations = (db.registrations || []).filter(r => r.eventId === event.id);
    const attendance = (db.attendance || []).filter(a => a.eventId === event.id);
    const feedback = (db.feedback || []).filter(f => f.eventId === event.id);
    const admin = (db.admins || []).find(a => a.id === event.adminId);
    
    return {
      ...event,
      admin: admin ? { name: admin.name, email: admin.email } : null,
      _count: {
        registrations: registrations.length,
        attendance: attendance.length,
        feedback: feedback.length
      }
    };
  });
  
  res.json({ events });
});

// Student endpoints
app.get('/api/student/events', (req, res) => {
  const events = (db.events || []).map(event => {
    const registrations = (db.registrations || []).filter(r => r.eventId === event.id);
    const attendance = (db.attendance || []).filter(a => a.eventId === event.id);
    
    return {
      ...event,
      isRegistered: false, // This would be determined by student ID in real implementation
      registrationStatus: null,
      availableSpots: event.maxParticipants ? event.maxParticipants - registrations.length : null,
      _count: {
        registrations: registrations.length,
        attendance: attendance.length
      }
    };
  });
  
  res.json({ events });
});

// Reporting endpoints
app.get('/api/reports/event-popularity', (req, res) => {
  const events = (db.events || []).map(event => {
    const registrations = (db.registrations || []).filter(r => r.eventId === event.id);
    const attendance = (db.attendance || []).filter(a => a.eventId === event.id);
    const feedback = (db.feedback || []).filter(f => f.eventId === event.id);
    const college = (db.colleges || []).find(c => c.id === event.collegeId);
    
    const avgRating = feedback.length > 0 
      ? feedback.reduce((sum, f) => sum + f.rating, 0) / feedback.length 
      : 0;
    
    const attendanceRate = registrations.length > 0 
      ? (attendance.length / registrations.length) * 100 
      : 0;
    
    return {
      eventId: event.id,
      title: event.title,
      eventType: event.eventType,
      college: college ? college.name : 'Unknown',
      totalRegistrations: registrations.length,
      totalAttendance: attendance.length,
      attendanceRate: Math.round(attendanceRate * 100) / 100,
      averageRating: Math.round(avgRating * 100) / 100,
      feedbackCount: feedback.length,
      startDate: event.startDate,
      venue: event.venue
    };
  });
  
  // Sort by number of registrations (most popular first)
  events.sort((a, b) => b.totalRegistrations - a.totalRegistrations);
  
  res.json({
    report: 'Event Popularity Report',
    generatedAt: new Date().toISOString(),
    totalEvents: events.length,
    events: events
  });
});

app.get('/api/reports/student-participation', (req, res) => {
  const students = (db.students || []).map(student => {
    const registrations = (db.registrations || []).filter(r => r.studentId === student.id);
    const attendance = (db.attendance || []).filter(a => a.studentId === student.id);
    const feedback = (db.feedback || []).filter(f => f.studentId === student.id);
    const college = (db.colleges || []).find(c => c.id === student.collegeId);
    
    const avgRating = feedback.length > 0 
      ? feedback.reduce((sum, f) => sum + f.rating, 0) / feedback.length 
      : 0;
    
    return {
      studentId: student.id,
      name: student.name,
      email: student.email,
      studentNumber: student.studentId,
      college: college ? college.name : 'Unknown',
      department: student.department,
      yearOfStudy: student.yearOfStudy,
      totalRegistrations: registrations.length,
      totalAttendance: attendance.length,
      totalFeedback: feedback.length,
      averageRating: Math.round(avgRating * 100) / 100,
      participationRate: registrations.length > 0 
        ? Math.round((attendance.length / registrations.length) * 10000) / 100 
        : 0
    };
  });
  
  // Sort by total attendance (most active first)
  students.sort((a, b) => b.totalAttendance - a.totalAttendance);
  
  res.json({
    report: 'Student Participation Report',
    generatedAt: new Date().toISOString(),
    totalStudents: students.length,
    students: students
  });
});

app.get('/api/reports/top-active-students', (req, res) => {
  const limit = parseInt(req.query.limit) || 3;
  
  const students = (db.students || []).map(student => {
    const registrations = (db.registrations || []).filter(r => r.studentId === student.id);
    const attendance = (db.attendance || []).filter(a => a.studentId === student.id);
    const feedback = (db.feedback || []).filter(f => f.studentId === student.id);
    const college = (db.colleges || []).find(c => c.id === student.collegeId);
    
    return {
      studentId: student.id,
      name: student.name,
      email: student.email,
      studentNumber: student.studentId,
      college: college ? college.name : 'Unknown',
      department: student.department,
      yearOfStudy: student.yearOfStudy,
      totalRegistrations: registrations.length,
      totalAttendance: attendance.length,
      totalFeedback: feedback.length,
      activityScore: attendance.length + (feedback.length * 0.5) // Weighted score
    };
  });
  
  // Sort by activity score and take top N
  students.sort((a, b) => b.activityScore - a.activityScore);
  const topStudents = students.slice(0, limit);
  
  res.json({
    report: `Top ${limit} Most Active Students`,
    generatedAt: new Date().toISOString(),
    students: topStudents
  });
});

app.get('/api/reports/events-by-type', (req, res) => {
  const eventType = req.query.type;
  
  let events = db.events || [];
  
  if (eventType) {
    events = events.filter(e => e.eventType === eventType);
  }
  
  const eventsWithStats = events.map(event => {
    const registrations = (db.registrations || []).filter(r => r.eventId === event.id);
    const attendance = (db.attendance || []).filter(a => a.eventId === event.id);
    const feedback = (db.feedback || []).filter(f => f.eventId === event.id);
    const college = (db.colleges || []).find(c => c.id === event.collegeId);
    
    const avgRating = feedback.length > 0 
      ? feedback.reduce((sum, f) => sum + f.rating, 0) / feedback.length 
      : 0;
    
    return {
      eventId: event.id,
      title: event.title,
      eventType: event.eventType,
      college: college ? college.name : 'Unknown',
      startDate: event.startDate,
      endDate: event.endDate,
      venue: event.venue,
      maxParticipants: event.maxParticipants,
      totalRegistrations: registrations.length,
      totalAttendance: attendance.length,
      averageRating: Math.round(avgRating * 100) / 100,
      feedbackCount: feedback.length
    };
  });
  
  // Group by event type
  const groupedByType = {};
  eventsWithStats.forEach(event => {
    if (!groupedByType[event.eventType]) {
      groupedByType[event.eventType] = [];
    }
    groupedByType[event.eventType].push(event);
  });
  
  res.json({
    report: eventType ? `Events by Type: ${eventType}` : 'Events by Type',
    generatedAt: new Date().toISOString(),
    filter: eventType || 'all',
    totalEvents: eventsWithStats.length,
    eventsByType: groupedByType,
    summary: Object.keys(groupedByType).map(type => ({
      eventType: type,
      count: groupedByType[type].length,
      totalRegistrations: groupedByType[type].reduce((sum, e) => sum + e.totalRegistrations, 0),
      totalAttendance: groupedByType[type].reduce((sum, e) => sum + e.totalAttendance, 0)
    }))
  });
});

app.get('/api/reports/college-statistics', (req, res) => {
  const colleges = (db.colleges || []).map(college => {
    const students = (db.students || []).filter(s => s.collegeId === college.id);
    const events = (db.events || []).filter(e => e.collegeId === college.id);
    const registrations = (db.registrations || []).filter(r => 
      students.some(s => s.id === r.studentId)
    );
    const attendance = (db.attendance || []).filter(a => 
      students.some(s => s.id === a.studentId)
    );
    const feedback = (db.feedback || []).filter(f => 
      students.some(s => s.id === f.studentId)
    );
    
    const avgRating = feedback.length > 0 
      ? feedback.reduce((sum, f) => sum + f.rating, 0) / feedback.length 
      : 0;
    
    return {
      collegeId: college.id,
      name: college.name,
      code: college.code,
      address: college.address,
      totalStudents: students.length,
      totalEvents: events.length,
      totalRegistrations: registrations.length,
      totalAttendance: attendance.length,
      totalFeedback: feedback.length,
      averageRating: Math.round(avgRating * 100) / 100,
      participationRate: students.length > 0 
        ? Math.round((attendance.length / students.length) * 10000) / 100 
        : 0
    };
  });
  
  res.json({
    report: 'College Statistics Report',
    generatedAt: new Date().toISOString(),
    totalColleges: colleges.length,
    colleges: colleges
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`🚀 Campus Events API running on port ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/health`);
  console.log(`🔑 Test credentials:`);
  console.log(`   Admin: admin@iitd.ac.in / admin123`);
  console.log(`   Student: student1@iitd.ac.in / student123`);
});
