const fs = require('fs');
const path = require('path');

// Simple in-memory database for demonstration
const db = {
  colleges: [
    { id: 1, name: 'Indian Institute of Technology Delhi', code: 'IITD', address: 'Hauz Khas, New Delhi, India' },
    { id: 2, name: 'National Institute of Technology Karnataka', code: 'NITK', address: 'Surathkal, Karnataka, India' },
    { id: 3, name: 'Birla Institute of Technology and Science', code: 'BITS', address: 'Pilani, Rajasthan, India' }
  ],
  admins: [
    { id: 1, name: 'Dr. Rajesh Kumar', email: 'admin@iitd.ac.in', password: 'admin123', collegeId: 1 },
    { id: 2, name: 'Prof. Sunita Sharma', email: 'admin@nitk.ac.in', password: 'admin123', collegeId: 2 },
    { id: 3, name: 'Dr. Amit Patel', email: 'admin@bits.ac.in', password: 'admin123', collegeId: 3 }
  ],
  students: [],
  events: [],
  registrations: [],
  attendance: [],
  feedback: []
};

// Generate students
const departments = ['Computer Science', 'Electronics', 'Mechanical', 'Civil', 'Chemical'];
const years = [1, 2, 3, 4, 5];

for (let collegeIndex = 0; collegeIndex < db.colleges.length; collegeIndex++) {
  const college = db.colleges[collegeIndex];
  
  for (let i = 1; i <= 50; i++) {
    db.students.push({
      id: db.students.length + 1,
      name: `Student ${i} ${college.code}`,
      email: `student${i}@${college.code.toLowerCase()}.ac.in`,
      password: 'student123',
      studentId: `${college.code}${String(i).padStart(3, '0')}`,
      yearOfStudy: years[Math.floor(Math.random() * years.length)],
      department: departments[Math.floor(Math.random() * departments.length)],
      collegeId: college.id
    });
  }
}

// Generate events
const eventTypes = ['hackathon', 'workshop', 'tech_talk', 'fest', 'seminar'];
const eventTitles = [
  'Annual Tech Fest',
  'AI/ML Workshop',
  'Blockchain Hackathon',
  'Cybersecurity Seminar',
  'Data Science Workshop',
  'Mobile App Development',
  'Web Development Bootcamp',
  'IoT Innovation Challenge',
  'Cloud Computing Workshop',
  'DevOps Training'
];

for (let collegeIndex = 0; collegeIndex < db.colleges.length; collegeIndex++) {
  const college = db.colleges[collegeIndex];
  const admin = db.admins[collegeIndex];
  
  for (let i = 0; i < 10; i++) {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() + Math.floor(Math.random() * 60) + 1);
    
    const endDate = new Date(startDate);
    endDate.setDate(endDate.getDate() + Math.floor(Math.random() * 3) + 1);
    
    const registrationDeadline = new Date(startDate);
    registrationDeadline.setDate(registrationDeadline.getDate() - Math.floor(Math.random() * 7) + 1);
    
    db.events.push({
      id: db.events.length + 1,
      title: `${eventTitles[i]} - ${college.code}`,
      description: `Join us for an exciting ${eventTypes[i % eventTypes.length]} at ${college.name}. This event will provide hands-on experience and networking opportunities.`,
      eventType: eventTypes[i % eventTypes.length],
      startDate: startDate.toISOString(),
      endDate: endDate.toISOString(),
      venue: `Auditorium ${i + 1}, ${college.name}`,
      maxParticipants: Math.floor(Math.random() * 100) + 50,
      registrationDeadline: registrationDeadline.toISOString(),
      collegeId: college.id,
      adminId: admin.id,
      status: 'active'
    });
  }
}

// Generate registrations
let totalRegistrations = 0;
for (const event of db.events) {
  const collegeStudents = db.students.filter(s => s.collegeId === event.collegeId);
  const numRegistrations = Math.floor(Math.random() * Math.min(collegeStudents.length, event.maxParticipants || 100));
  
  const shuffledStudents = collegeStudents.sort(() => 0.5 - Math.random());
  const selectedStudents = shuffledStudents.slice(0, numRegistrations);
  
  for (const student of selectedStudents) {
    db.registrations.push({
      id: db.registrations.length + 1,
      studentId: student.id,
      eventId: event.id,
      registeredAt: new Date().toISOString(),
      status: 'registered'
    });
    totalRegistrations++;
  }
}

// Generate attendance (for past events)
let totalAttendance = 0;
const pastEvents = db.events.filter(e => new Date(e.startDate) < new Date());

for (const event of pastEvents) {
  const eventRegistrations = db.registrations.filter(r => r.eventId === event.id && r.status === 'registered');
  
  const attendanceRate = 0.7 + Math.random() * 0.2;
  const numAttendees = Math.floor(eventRegistrations.length * attendanceRate);
  
  for (let i = 0; i < numAttendees; i++) {
    const registration = eventRegistrations[i];
    db.attendance.push({
      id: db.attendance.length + 1,
      registrationId: registration.id,
      studentId: registration.studentId,
      eventId: event.id,
      checkedInAt: new Date().toISOString(),
      status: 'present'
    });
    totalAttendance++;
  }
}

// Generate feedback
let totalFeedback = 0;
for (const attendanceRecord of db.attendance) {
  if (Math.random() < 0.7) {
    const rating = Math.floor(Math.random() * 5) + 1;
    const comments = [
      'Great event! Learned a lot.',
      'Well organized and informative.',
      'Could be better with more hands-on activities.',
      'Excellent speakers and content.',
      'Good networking opportunities.',
      'Event was okay, room for improvement.',
      'Amazing experience, highly recommended!',
      'Good event but could use better time management.'
    ];
    
    db.feedback.push({
      id: db.feedback.length + 1,
      studentId: attendanceRecord.studentId,
      eventId: attendanceRecord.eventId,
      rating,
      comment: comments[Math.floor(Math.random() * comments.length)],
      submittedAt: new Date().toISOString()
    });
    totalFeedback++;
  }
}

// Save to JSON file
const dbPath = path.join(__dirname, 'simple-db.json');
fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));

console.log('🌱 Simple database seeding completed!');
console.log('\n📊 Summary:');
console.log(`- Colleges: ${db.colleges.length}`);
console.log(`- Admins: ${db.admins.length}`);
console.log(`- Students: ${db.students.length}`);
console.log(`- Events: ${db.events.length}`);
console.log(`- Registrations: ${totalRegistrations}`);
console.log(`- Attendance: ${totalAttendance}`);
console.log(`- Feedback: ${totalFeedback}`);

console.log('\n🔑 Test Credentials:');
console.log('Admin Login:');
console.log('- Email: admin@iitd.ac.in, Password: admin123');
console.log('- Email: admin@nitk.ac.in, Password: admin123');
console.log('- Email: admin@bits.ac.in, Password: admin123');
console.log('\nStudent Login:');
console.log('- Email: student1@iitd.ac.in, Password: student123');
console.log('- Email: student1@nitk.ac.in, Password: student123');
console.log('- Email: student1@bits.ac.in, Password: student123');

console.log(`\n💾 Database saved to: ${dbPath}`);
