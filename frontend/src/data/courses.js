// Course and subject data ported from the Note-IT draft site (pages/bcsit.html, pages/bba.html).
// Subject names are unchanged except for obvious typo fixes.

export const COURSES = {
  bcsit: {
    slug: 'bcsit',
    path: '/courses/bcsit',
    number: '01',
    short: 'BCSIT',
    field: 'Computer Science & IT',
    fullName: 'Bachelor of Computer System and Information Technology',
    semesters: [
      [
        ['ENG 111', 'English'],
        ['MTH 113', 'Mathematics I'],
        ['CMP 173', 'Internet Technology I'],
        ['CMP 171', 'Fundamentals of Computer System'],
        ['CMP 172', 'Programming Language'],
      ],
      [
        ['ENG 112', 'Business Communication'],
        ['MTH 114', 'Mathematics II'],
        ['CMP 174', 'Digital System'],
        ['CMP 175', 'Object-Oriented Programming'],
        ['CMP 176', 'Data Structure and Algorithm'],
        ['PRJ 181', 'Project I'],
      ],
      [
        ['STT 220', 'Linear Algebra and Probability'],
        ['CMP 271', 'Database Management System'],
        ['CMP 272', 'Object Oriented Analysis and Design'],
        ['CMP 273', 'Internet Technology II'],
        ['MGT 222', 'Principles of Management'],
      ],
      [
        ['CMP 275', 'Computer Architecture and Microprocessor'],
        ['CMP 274', 'Numerical Methods'],
        ['CMP 276', 'Software Engineering and Project Management'],
        ['CMP 277', 'Data Communication and Networks'],
        ['FIN 222', 'Fundamentals of Financial Management'],
        ['PRJ 281', 'Project II'],
      ],
      [
        ['MGT 322', 'Organizational Behavior'],
        ['CMP 471', 'Artificial Intelligence'],
        ['MKT 351', 'Digital Marketing'],
        ['CMP 381', 'Operating Systems'],
      ],
      [
        ['ECO 322', 'Applied Economics'],
        ['CMP 382', 'Cloud Computing'],
        ['CMP 384', 'Computer Graphics'],
        ['RCH 322', 'Research Methods'],
      ],
      [
        ['MGT 422', 'Strategic Management'],
        ['MGT 423', 'Management of Human Resources'],
        ['CMP 383', 'Digital Economy'],
        ['CMP 472', 'Information System Security'],
        ['PRJ 481', 'Major Project'],
      ],
      [
        ['MGT 424', 'Innovation and Entrepreneurship'],
        ['LAW 422', 'Legal Aspects of Business and Technology'],
        ['INT 494', 'Internship'],
      ],
    ],
  },
  bba: {
    slug: 'bba',
    path: '/courses/bba',
    number: '02',
    short: 'BBA',
    field: 'Business Administration',
    fullName: 'Bachelor of Business Administration',
    semesters: [
      [
        ['ENG 101', 'English I'],
        ['MTH 101', 'Business Mathematics I'],
        ['MIS 101', 'Computer and IT Applications'],
        ['MGT 111', 'Principles of Management'],
        ['ACC 121', 'Financial Accounting I'],
      ],
      [
        ['ENG 102', 'English II'],
        ['MTH 102', 'Business Mathematics II'],
        ['ECO 101', 'Introductory Microeconomics'],
        ['PSY 101', 'General Psychology'],
        ['ACC 122', 'Financial Accounting'],
      ],
      [
        ['STT 101', 'Business Statistics'],
        ['ECO 201', 'Introductory Macroeconomics'],
        ['SOC 101', 'Fundamentals of Sociology'],
        ['FIN 131', 'Essentials of Finance'],
        ['ENG 201', 'Business Communication I'],
      ],
      [
        ['STT 201', 'Data Analysis and Modeling'],
        ['ENG 111', 'Business and Society'],
        ['MKT 241', 'Principles of Marketing'],
        ['MGT 211', 'Fundamentals of Organizational Behaviour'],
        ['FIN 231', 'Financial Management'],
        ['ENG 202', 'Business Communication II'],
      ],
      [
        ['ACC 221', 'Basics of Managerial Accounting'],
        ['RCH 311', 'Business Research Methods'],
        ['MGT 314', 'Management of Human Resources'],
        ['MGT 311', 'Fundamentals of Operations Management'],
      ],
      [
        ['MIS 201', 'Introduction to Management Information Systems'],
        ['LAW 291', 'Legal Aspects of Business and Technology'],
        ['MGT 212', 'Business and Society'],
        ['PRJ 491', 'Project Work'],
      ],
      [
        ['MGT 411', 'Business Environment in Nepal'],
        ['MGT 312', 'Fundamentals of Entrepreneurship'],
        ['INT 391', 'Internship'],
      ],
      [
        ['MGT 412', 'Strategic Management'],
        ['MGT 313', 'Introduction to International Business'],
        ['MIS 301', 'Essentials of e-Business'],
      ],
    ],
  },
}

export const COURSE_LIST = [COURSES.bcsit, COURSES.bba]
