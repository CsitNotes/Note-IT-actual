// Course and subject data ported from the Note-IT draft site (pages/bcsit.html, pages/bba.html).
// Subject names are unchanged except for obvious typo fixes.
// Each entry is [code, name, description], with descriptions from the same pages. CMP 277 and
// STT 101 have none: the draft gives them another subject's text.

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
        ['ENG 111', 'English', 'Foundations of academic English: reading comprehension, writing, and professional communication.'],
        ['MTH 113', 'Mathematics I', 'Fundamentals of calculus and algebra used in computing and engineering problem solving.'],
        ['CMP 173', 'Internet Technology I', 'Web architectures and foundational front-end web development'],
        ['CMP 171', 'Fundamentals of Computer System', 'Basic computer hardware, organization, and operating systems'],
        ['CMP 172', 'Programming Language', 'Structured programming concepts using the C language'],
      ],
      [
        ['ENG 112', 'Business Communication', 'Professional business writing, interpersonal skills, and corporate presentation techniques.'],
        ['MTH 114', 'Mathematics II', 'Linear algebra, matrices, and discrete mathematical structures for computing.'],
        ['CMP 174', 'Digital System', 'Design and analysis of digital circuits, logic gates, and combinational and sequential systems.'],
        ['CMP 175', 'Object-Oriented Programming', 'Object-oriented principles, class design, inheritance, and software reuse patterns.'],
        ['CMP 176', 'Data Structure and Algorithm', 'Data structures, algorithm design, and computational efficiency for software development.'],
        ['PRJ 181', 'Project I', 'Collaborative software project development with planning, design, and implementation phases.'],
      ],
      [
        ['STT 220', 'Linear Algebra and Probability', 'Linear algebra and probability foundations for computing, machine learning, and data analysis.'],
        ['CMP 271', 'Database Management System', 'Database concepts, relational models, SQL, and data organization for business applications.'],
        ['CMP 272', 'Object Oriented Analysis and Design', 'Analysis and design of software systems using UML, modeling, and architectural patterns.'],
        ['CMP 273', 'Internet Technology II', 'Advanced internet technologies, web development, and networked application design.'],
        ['MGT 222', 'Principles of Management', 'Management principles focused on planning, organizing, leading, and controlling organizational resources.'],
      ],
      [
        ['CMP 275', 'Computer Architecture and Microprocessor', 'Computer architecture and microprocessor design, instruction sets, and system organization.'],
        ['CMP 274', 'Numerical Methods', 'Numerical methods for computation, approximation techniques, and scientific problem solving.'],
        ['CMP 276', 'Software Engineering and Project Management', 'Software engineering practices, project lifecycle management, and quality assurance techniques.'],
        ['CMP 277', 'Data Communication and Networks'],
        ['FIN 222', 'Fundamentals of Financial Management', 'Financial management principles such as budgeting, investment analysis, and corporate finance basics.'],
        ['PRJ 281', 'Project II', 'Advanced software project development with testing, deployment, and team collaboration.'],
      ],
      [
        ['MGT 322', 'Organizational Behavior', 'Organizational behavior theories, workplace dynamics, motivation, and leadership.'],
        ['CMP 471', 'Artificial Intelligence', 'Artificial intelligence concepts, machine learning basics, and intelligent system design.'],
        ['MKT 351', 'Digital Marketing', 'Digital marketing strategies, social media campaigns, and online consumer engagement techniques.'],
        ['CMP 381', 'Operating Systems', 'Operating system concepts, process management, memory, and file system organization.'],
      ],
      [
        ['ECO 322', 'Applied Economics', 'Applied economics for business decisions, market analysis, and resource allocation.'],
        ['CMP 382', 'Cloud Computing', 'Cloud computing fundamentals, virtualization, and scalable infrastructure services.'],
        ['CMP 384', 'Computer Graphics', 'Computer graphics principles including rendering, modeling, and visual computing techniques.'],
        ['RCH 322', 'Research Methods', 'Research methods for data collection, analysis, and academic or technical investigation.'],
      ],
      [
        ['MGT 422', 'Strategic Management', 'Strategic management concepts applied to business planning, competition, and governance.'],
        ['MGT 423', 'Management of Human Resources', 'Human resource management concepts, staffing, training, and organizational development.'],
        ['CMP 383', 'Digital Economy', 'Digital economy trends, e-commerce business models, and technology-driven market transformation.'],
        ['CMP 472', 'Information System Security', 'Information systems security, threats, and safeguards for networked business environments.'],
        ['PRJ 481', 'Major Project', 'Major project planning, execution, and presentation of a comprehensive software solution.'],
      ],
      [
        ['MGT 424', 'Innovation and Entrepreneurship', 'Innovation and entrepreneurship fundamentals, startup strategies, and venture planning.'],
        ['LAW 422', 'Legal Aspects of Business and Technology', 'Legal aspects of business and technology including contracts, compliance, and intellectual property.'],
        ['INT 494', 'Internship', 'Industry practicum experience with workplace training, professional development, and project reporting.'],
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
        ['ENG 101', 'English I', 'Foundations of academic English: composition, reading comprehension, and business communication basics.'],
        ['MTH 101', 'Business Mathematics I', 'Algebraic and quantitative techniques for business problem solving, interest calculations, and financial arithmetic.'],
        ['MIS 101', 'Computer and IT Applications', 'Practical IT skills and applications for business, including office tools and basic computer literacy.'],
        ['MGT 111', 'Principles of Management', 'Foundations of management theory covering planning, organizing, leading, and controlling business activities.'],
        ['ACC 121', 'Financial Accounting I', 'Introduces fundamental concepts and principles of financial accounting'],
      ],
      [
        ['ENG 102', 'English II', 'Advanced English focusing on business writing, presentations, and professional communication.'],
        ['MTH 102', 'Business Mathematics II', 'Advanced quantitative methods for business decision-making, including statistics and financial mathematics.'],
        ['ECO 101', 'Introductory Microeconomics', 'Supply and demand analysis, consumer behavior, and market structures at the firm level.'],
        ['PSY 101', 'General Psychology', 'Introduction to psychological principles, human behavior, and their application in organizational settings.'],
        ['ACC 122', 'Financial Accounting', 'Continuation of financial accounting principles, ledger systems, and preparation of financial statements.'],
      ],
      [
        ['STT 101', 'Business Statistics'],
        ['ECO 201', 'Introductory Macroeconomics', 'Aggregate economic indicators, national income, inflation, and macroeconomic policy overview.'],
        ['SOC 101', 'Fundamentals of Sociology', 'Introduction to sociological concepts, social institutions, and their influence on business and society.'],
        ['FIN 131', 'Essentials of Finance', 'Core financial principles, time value of money, and introductory capital market concepts.'],
        ['ENG 201', 'Business Communication I', 'Introduction to business communication skills, report writing, and professional correspondence.'],
      ],
      [
        ['STT 201', 'Data Analysis and Modeling', 'Statistical modeling techniques, regression analysis, and predictive business forecasting methods.'],
        ['ENG 111', 'Business and Society', 'Corporate social responsibility, business ethics, and stakeholder relationships in contemporary organizations.'],
        ['MKT 241', 'Principles of Marketing', 'Core marketing concepts including consumer behavior, product positioning, and promotional strategies.'],
        ['MGT 211', 'Fundamentals of Organizational Behaviour', 'Study of individual and group behavior within organizations, motivation, leadership, and team dynamics.'],
        ['FIN 231', 'Financial Management', 'Corporate finance concepts such as capital budgeting, financial analysis, and working capital management.'],
        ['ENG 202', 'Business Communication II', 'Advanced business communication focusing on professional reports, presentations, and corporate correspondence.'],
      ],
      [
        ['ACC 221', 'Basics of Managerial Accounting', 'Cost behavior, financial statement analysis, and managerial decision-making tools for business operations.'],
        ['RCH 311', 'Business Research Methods', 'Research design, data collection methods, and empirical analysis for organizational decision support.'],
        ['MGT 314', 'Management of Human Resources', 'Human resource planning, recruitment, performance management, and workplace development strategies.'],
        ['MGT 311', 'Fundamentals of Operations Management', 'Production systems, process improvement, and operational efficiency for service and manufacturing settings.'],
      ],
      [
        ['MIS 201', 'Introduction to Management Information Systems', 'Information systems fundamentals, data management, and business application integration.'],
        ['LAW 291', 'Legal Aspects of Business and Technology', 'Legal frameworks for commerce, technology law, intellectual property, and regulatory compliance.'],
        ['MGT 212', 'Business and Society', 'Corporate social responsibility, stakeholder theory, and the role of business in society.'],
        ['PRJ 491', 'Project Work', 'Capstone project execution, field research, and final project defense.'],
      ],
      [
        ['MGT 411', 'Business Environment in Nepal', 'Country-specific economic, regulatory, and socio-political factors shaping business in Nepal.'],
        ['MGT 312', 'Fundamentals of Entrepreneurship', 'Opportunity recognition, business model design, and startup basics for aspiring entrepreneurs.'],
        ['INT 391', 'Internship', 'Professional industry placement, practical training, and internship evaluation requirements.'],
      ],
      [
        ['MGT 412', 'Strategic Management', 'Advanced strategic planning, competitive dynamics, and national-level strategy considerations.'],
        ['MGT 313', 'Introduction to International Business', 'Global trade concepts, cross-border operations, and international market entry strategies.'],
        ['MIS 301', 'Essentials of e-Business', 'E-commerce frameworks, digital commerce strategy, and online business models.'],
      ],
    ],
  },
}

export const COURSE_LIST = [COURSES.bcsit, COURSES.bba]
