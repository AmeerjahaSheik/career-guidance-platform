import React, { useState } from 'react';

const EducationGuidance = () => {
  const [selectedLevel, setSelectedLevel] = useState(null);

  const educationLevels = [
    {
      id: 'post10th',
      title: 'After 10th Standard',
      icon: '📖',
      branches: [
        {
          name: 'Intermediate (BIPC)',
          description: 'Biology, Physics, Chemistry - Medical Stream',
          details: {
            subjects: ['Biology', 'Physics', 'Chemistry', 'Mathematics (Optional)', 'English'],
            duration: '2 Years',
            careerPaths: ['MBBS', 'BDS', 'BAMS', 'BHMS', 'Pharmacy', 'Nursing', 'Physiotherapy', 'Veterinary Science'],
            eligibility: 'Minimum 60% in 10th with Science subjects',
            topColleges: ['Narayana College', 'Sri Chaitanya', 'Aakash Institute', 'FIITJEE', 'Allen Career Institute'],
            futureScope: 'Medical field offers diverse opportunities from clinical practice to research, healthcare management, pharmaceutical industry, and biotechnology. High demand for healthcare professionals with excellent career growth and social impact.',
            examinations: ['NEET (National Eligibility cum Entrance Test)', 'State Medical Entrance Tests', 'AIIMS MBBS', 'JIPMER'],
            averageFees: '₹50,000 - ₹2,00,000 per year (varies by institution)',
            jobOpportunities: 'Doctor, Dentist, Pharmacist, Medical Researcher, Healthcare Administrator, Medical Writer'
          }
        },
        {
          name: 'Intermediate (MPC)',
          description: 'Mathematics, Physics, Chemistry - Engineering Stream',
          details: {
            subjects: ['Mathematics', 'Physics', 'Chemistry', 'English'],
            duration: '2 Years',
            careerPaths: ['B.Tech/B.E', 'B.Sc', 'B.Arch', 'Defense Services', 'Pilot Training', 'Merchant Navy'],
            eligibility: 'Minimum 60% in 10th with Mathematics and Science',
            topColleges: ['Narayana College', 'Sri Chaitanya', 'Aakash Institute', 'FIITJEE', 'Resonance'],
            futureScope: 'Engineering and technology sectors with opportunities in IT, core engineering, emerging technologies like AI, robotics, renewable energy, and space technology. Excellent global career prospects.',
            examinations: ['JEE Main', 'JEE Advanced', 'State Engineering Entrance Tests', 'BITSAT', 'VITEEE'],
            averageFees: '₹40,000 - ₹1,50,000 per year (varies by institution)',
            jobOpportunities: 'Software Engineer, Mechanical Engineer, Civil Engineer, Electrical Engineer, Aerospace Engineer, Data Scientist'
          }
        },
        {
          name: 'Intermediate (CEC)',
          description: 'Commerce, Economics, Civics - Commerce Stream',
          details: {
            subjects: ['Commerce', 'Economics', 'Civics', 'Mathematics (Optional)', 'English'],
            duration: '2 Years',
            careerPaths: ['B.Com', 'BBA', 'CA', 'CS', 'CMA', 'Banking', 'Economics', 'Law'],
            eligibility: 'Minimum 50% in 10th standard',
            topColleges: ['Commerce Colleges', 'Business Studies Institutes', 'Osmania University', 'Kakatiya University'],
            futureScope: 'Business, finance, and commerce sectors with opportunities in banking, accounting, entrepreneurship, financial analysis, and corporate management. Growing demand in fintech and digital commerce.',
            examinations: ['CA Foundation', 'CS Foundation', 'CMA Foundation', 'CLAT (for Law)', 'BBA Entrance Tests'],
            averageFees: '₹20,000 - ₹80,000 per year (varies by institution)',
            jobOpportunities: 'Chartered Accountant, Company Secretary, Banking Professional, Financial Analyst, Business Consultant, Entrepreneur'
          }
        },
        {
          name: 'Intermediate (HEC)',
          description: 'History, Economics, Civics - Arts/Humanities Stream',
          details: {
            subjects: ['History', 'Economics', 'Civics', 'Geography (Optional)', 'English'],
            duration: '2 Years',
            careerPaths: ['BA', 'BBA', 'Law', 'Journalism', 'Psychology', 'Social Work', 'Public Administration'],
            eligibility: 'Minimum 50% in 10th standard',
            topColleges: ['Government Junior Colleges', 'Private Arts Colleges', 'Osmania University Colleges'],
            futureScope: 'Diverse opportunities in civil services, journalism, law, social work, education, psychology, and public administration. Growing demand in content creation, digital media, and social entrepreneurship.',
            examinations: ['CLAT (Law)', 'UPSC (Civil Services)', 'State PSC Exams', 'Journalism Entrance Tests'],
            averageFees: '₹15,000 - ₹60,000 per year (varies by institution)',
            jobOpportunities: 'Civil Servant, Lawyer, Journalist, Psychologist, Social Worker, Teacher, Content Writer'
          }
        },
        {
          name: 'Diploma Courses',
          description: 'Technical/Professional 3-Year Programs',
          details: {
            subjects: ['Core Technical Subjects', 'Mathematics', 'Physics', 'Engineering Drawing', 'Workshop Practice'],
            duration: '3 Years',
            careerPaths: ['Direct Job Entry', 'Lateral Entry to B.Tech (2nd Year)', 'Entrepreneurship', 'Higher Diploma'],
            eligibility: 'Completion of 10th standard with minimum 50%',
            topColleges: ['Government Polytechnics', 'Private Technical Institutes', 'State Board of Technical Education'],
            futureScope: 'Immediate job opportunities with option for higher education through lateral entry. Strong demand in manufacturing, construction, IT, and technical services sectors.',
            examinations: ['State Polytechnic Entrance Tests', 'Direct Admission based on 10th marks'],
            averageFees: '₹10,000 - ₹50,000 per year (Government colleges are cheaper)',
            jobOpportunities: 'Technical Assistant, Junior Engineer, Technician, Supervisor, Technical Sales Executive'
          }
        }
      ]
    },
    {
      id: 'afterIntermediate',
      title: 'After Intermediate/12th',
      icon: '🎓',
      branches: [
        {
          name: 'B.Tech - Computer Science Engineering',
          description: 'Software Development, AI, Data Science, Cybersecurity',
          details: {
            subjects: ['Programming Languages', 'Data Structures & Algorithms', 'Computer Networks', 'Database Systems', 'Software Engineering', 'Artificial Intelligence', 'Machine Learning', 'Cybersecurity'],
            duration: '4 Years',
            careerPaths: ['Software Engineer', 'Data Scientist', 'AI/ML Engineer', 'Cybersecurity Analyst', 'Product Manager', 'Technical Architect'],
            eligibility: 'JEE Main/State CET with MPC background, minimum 75% in 12th',
            topColleges: ['IIT Delhi', 'IIT Bombay', 'IIT Madras', 'IIIT Hyderabad', 'NIT Warangal', 'BITS Pilani'],
            futureScope: 'Highest demand in IT industry with opportunities in software development, artificial intelligence, data science, cybersecurity, and emerging technologies. Excellent global career prospects with high salary packages.',
            examinations: ['JEE Main', 'JEE Advanced', 'BITSAT', 'State Engineering Entrance Tests'],
            averageFees: '₹2,00,000 - ₹15,00,000 per year (varies significantly by institution)',
            jobOpportunities: 'Software Developer (₹6-25 LPA), Data Scientist (₹8-30 LPA), AI Engineer (₹10-40 LPA), Product Manager (₹15-50 LPA)'
          }
        },
        {
          name: 'B.Tech - Electronics & Communication',
          description: 'Electronics, Telecommunications, VLSI, Embedded Systems',
          details: {
            subjects: ['Electronic Circuits', 'Digital Signal Processing', 'Communication Systems', 'VLSI Design', 'Embedded Systems', 'Microprocessors', 'Control Systems'],
            duration: '4 Years',
            careerPaths: ['Electronics Engineer', 'VLSI Designer', 'Embedded Systems Engineer', 'Telecommunications Engineer', 'Hardware Engineer', 'R&D Engineer'],
            eligibility: 'JEE Main/State CET with MPC background, minimum 75% in 12th',
            topColleges: ['IIT Kharagpur', 'IIT Kanpur', 'NIT Surathkal', 'IIIT Bangalore', 'VIT Vellore'],
            futureScope: 'Growing demand in electronics, telecommunications, IoT, automotive electronics, and semiconductor industry. Opportunities in research and development of cutting-edge technologies.',
            examinations: ['JEE Main', 'JEE Advanced', 'State Engineering Entrance Tests'],
            averageFees: '₹1,50,000 - ₹12,00,000 per year',
            jobOpportunities: 'Electronics Engineer (₹5-20 LPA), VLSI Designer (₹8-25 LPA), Embedded Engineer (₹6-22 LPA)'
          }
        },
        {
          name: 'B.Tech - Mechanical Engineering',
          description: 'Manufacturing, Automotive, Aerospace, Robotics',
          details: {
            subjects: ['Thermodynamics', 'Fluid Mechanics', 'Machine Design', 'Manufacturing Processes', 'Automotive Engineering', 'Robotics', 'CAD/CAM'],
            duration: '4 Years',
            careerPaths: ['Mechanical Engineer', 'Automotive Engineer', 'Aerospace Engineer', 'Manufacturing Engineer', 'Robotics Engineer', 'Design Engineer'],
            eligibility: 'JEE Main/State CET with MPC background, minimum 75% in 12th',
            topColleges: ['IIT Madras', 'IIT Delhi', 'NIT Trichy', 'BITS Pilani', 'VIT Vellore'],
            futureScope: 'Core engineering field with opportunities in automotive, aerospace, manufacturing, renewable energy, and robotics. Growing demand in automation and sustainable technologies.',
            examinations: ['JEE Main', 'JEE Advanced', 'State Engineering Entrance Tests'],
            averageFees: '₹1,50,000 - ₹12,00,000 per year',
            jobOpportunities: 'Mechanical Engineer (₹4-18 LPA), Automotive Engineer (₹5-20 LPA), Design Engineer (₹6-22 LPA)'
          }
        },
        {
          name: 'B.Tech - Civil Engineering',
          description: 'Construction, Infrastructure, Urban Planning, Environmental',
          details: {
            subjects: ['Structural Engineering', 'Geotechnical Engineering', 'Transportation Engineering', 'Environmental Engineering', 'Construction Management', 'Urban Planning'],
            duration: '4 Years',
            careerPaths: ['Civil Engineer', 'Structural Engineer', 'Construction Manager', 'Urban Planner', 'Environmental Engineer', 'Project Manager'],
            eligibility: 'JEE Main/State CET with MPC background, minimum 75% in 12th',
            topColleges: ['IIT Roorkee', 'IIT Madras', 'NIT Surathkal', 'BITS Pilani', 'Thapar University'],
            futureScope: 'Essential for infrastructure development with opportunities in construction, urban planning, environmental engineering, and smart city projects. Government and private sector opportunities.',
            examinations: ['JEE Main', 'JEE Advanced', 'State Engineering Entrance Tests'],
            averageFees: '₹1,50,000 - ₹10,00,000 per year',
            jobOpportunities: 'Civil Engineer (₹4-16 LPA), Structural Engineer (₹5-18 LPA), Project Manager (₹8-25 LPA)'
          }
        },
        {
          name: 'MBBS - Bachelor of Medicine and Surgery',
          description: 'General Medicine, Surgery, Specialized Medical Practice',
          details: {
            subjects: ['Anatomy', 'Physiology', 'Biochemistry', 'Pathology', 'Pharmacology', 'Microbiology', 'Forensic Medicine', 'Community Medicine', 'Internal Medicine', 'Surgery', 'Obstetrics & Gynecology', 'Pediatrics'],
            duration: '5.5 Years (including 1-year internship)',
            careerPaths: ['General Practitioner', 'Medical Specialist', 'Surgeon', 'Medical Researcher', 'Hospital Administrator', 'Public Health Officer'],
            eligibility: 'NEET qualification with BIPC background, minimum 50% for General category',
            topColleges: ['AIIMS Delhi', 'AIIMS Jodhpur', 'JIPMER Puducherry', 'King George Medical University', 'Grant Medical College Mumbai'],
            futureScope: 'Healthcare sector with opportunities in clinical practice, research, medical administration, and specialized medical fields. High social impact and respect in society with excellent earning potential.',
            examinations: ['NEET UG', 'AIIMS MBBS (now merged with NEET)', 'State Medical Entrance Tests'],
            averageFees: '₹50,000 - ₹25,00,000 per year (Government vs Private)',
            jobOpportunities: 'General Practitioner (₹6-15 LPA), Medical Specialist (₹15-50 LPA), Surgeon (₹20-1 Cr+ per year)'
          }
        },
        {
          name: 'BDS - Bachelor of Dental Surgery',
          description: 'Dental Medicine, Oral Surgery, Orthodontics',
          details: {
            subjects: ['Dental Anatomy', 'Oral Pathology', 'Periodontology', 'Orthodontics', 'Oral Surgery', 'Prosthodontics', 'Conservative Dentistry', 'Pedodontics'],
            duration: '5 Years (including 1-year internship)',
            careerPaths: ['General Dentist', 'Orthodontist', 'Oral Surgeon', 'Periodontist', 'Dental Researcher', 'Dental Practice Owner'],
            eligibility: 'NEET qualification with BIPC background, minimum 50% for General category',
            topColleges: ['Maulana Azad Institute of Dental Sciences', 'Government Dental College Mumbai', 'King George Dental College'],
            futureScope: 'Growing demand for dental care with opportunities in private practice, specialized dental treatments, cosmetic dentistry, and dental research. Good work-life balance and entrepreneurial opportunities.',
            examinations: ['NEET UG', 'State Dental Entrance Tests'],
            averageFees: '₹50,000 - ₹15,00,000 per year',
            jobOpportunities: 'General Dentist (₹4-12 LPA), Specialist Dentist (₹8-25 LPA), Private Practice (₹10-50 LPA+)'
          }
        },
        {
          name: 'B.Pharmacy - Bachelor of Pharmacy',
          description: 'Pharmaceutical Sciences, Drug Development, Clinical Pharmacy',
          details: {
            subjects: ['Pharmaceutical Chemistry', 'Pharmacology', 'Pharmaceutics', 'Pharmacognosy', 'Clinical Pharmacy', 'Hospital Pharmacy', 'Drug Regulatory Affairs'],
            duration: '4 Years',
            careerPaths: ['Pharmacist', 'Drug Inspector', 'Medical Representative', 'Research Scientist', 'Regulatory Affairs Officer', 'Clinical Research Associate'],
            eligibility: 'State Pharmacy Entrance Test with BIPC background, minimum 50%',
            topColleges: ['Jamia Hamdard University', 'Manipal College of Pharmaceutical Sciences', 'JSS College of Pharmacy'],
            futureScope: 'Pharmaceutical industry growth with opportunities in drug development, clinical research, regulatory affairs, and hospital pharmacy. Growing demand in biotechnology and personalized medicine.',
            examinations: ['State Pharmacy Entrance Tests', 'GPAT (for PG)', 'University-specific entrance tests'],
            averageFees: '₹80,000 - ₹4,00,000 per year',
            jobOpportunities: 'Pharmacist (₹3-8 LPA), Medical Representative (₹4-10 LPA), Research Scientist (₹6-15 LPA)'
          }
        }
      ]
    },
    {
      id: 'afterDegree',
      title: 'After Degree (PG Options)',
      icon: '🎯',
      branches: [
        {
          name: 'M.Tech - Computer Science',
          description: 'Advanced Computing, AI/ML, Cybersecurity Specialization',
          details: {
            subjects: ['Advanced Algorithms', 'Machine Learning', 'Deep Learning', 'Computer Vision', 'Natural Language Processing', 'Cybersecurity', 'Distributed Systems', 'Research Methodology'],
            duration: '2 Years',
            careerPaths: ['Senior Software Engineer', 'AI/ML Researcher', 'Technical Architect', 'Data Scientist', 'Research Scientist', 'PhD Preparation'],
            eligibility: 'B.Tech/B.E in relevant field with GATE score or university entrance test',
            topColleges: ['IIT Delhi', 'IIT Bombay', 'IISc Bangalore', 'IIIT Hyderabad', 'NIT Warangal'],
            futureScope: 'Advanced career opportunities in research, academia, and specialized industry roles. Leadership positions in technology companies and research institutions.',
            examinations: ['GATE', 'University-specific entrance tests', 'Direct admission for sponsored candidates'],
            averageFees: '₹2,00,000 - ₹8,00,000 for 2 years',
            jobOpportunities: 'Senior Engineer (₹12-35 LPA), Research Scientist (₹15-45 LPA), Technical Architect (₹20-60 LPA)'
          }
        },
        {
          name: 'MBA - Master of Business Administration',
          description: 'Business Management, Strategy, Leadership, Entrepreneurship',
          details: {
            subjects: ['Strategic Management', 'Finance', 'Marketing', 'Operations', 'Human Resources', 'Business Analytics', 'Entrepreneurship', 'Leadership'],
            duration: '2 Years',
            careerPaths: ['Management Consultant', 'Product Manager', 'Business Analyst', 'Investment Banker', 'Marketing Manager', 'Entrepreneur'],
            eligibility: 'Any bachelor\'s degree with CAT/MAT/XAT/GMAT score, minimum 50%',
            topColleges: ['IIM Ahmedabad', 'IIM Bangalore', 'IIM Calcutta', 'ISB Hyderabad', 'FMS Delhi', 'XLRI Jamshedpur'],
            futureScope: 'Leadership and management roles across various industries with high growth potential. Opportunities in consulting, finance, technology, and entrepreneurship.',
            examinations: ['CAT', 'XAT', 'MAT', 'GMAT', 'SNAP', 'NMAT'],
            averageFees: '₹8,00,000 - ₹25,00,000 for 2 years',
            jobOpportunities: 'Management Consultant (₹15-40 LPA), Product Manager (₹18-50 LPA), Investment Banker (₹20-80 LPA)'
          }
        },
        {
          name: 'MD - Doctor of Medicine',
          description: 'Medical Specialization in Various Clinical Fields',
          details: {
            subjects: ['Specialized Medical Knowledge', 'Clinical Research', 'Advanced Diagnostics', 'Treatment Protocols', 'Medical Ethics', 'Healthcare Management'],
            duration: '3 Years',
            careerPaths: ['Medical Specialist', 'Hospital Consultant', 'Medical Researcher', 'Department Head', 'Medical College Professor', 'Healthcare Administrator'],
            eligibility: 'MBBS degree with NEET PG qualification, completion of internship',
            topColleges: ['AIIMS Delhi', 'PGI Chandigarh', 'JIPMER Puducherry', 'King George Medical University', 'Grant Medical College'],
            futureScope: 'Specialized medical practice with opportunities in clinical care, medical research, teaching, and healthcare administration. High earning potential and social respect.',
            examinations: ['NEET PG', 'AIIMS PG (now merged with NEET PG)', 'State PG Medical Entrance Tests'],
            averageFees: '₹50,000 - ₹15,00,000 per year',
            jobOpportunities: 'Medical Specialist (₹20-60 LPA), Senior Consultant (₹30-1 Cr+ per year), Professor (₹15-40 LPA)'
          }
        },
        {
          name: 'MS - Master of Surgery',
          description: 'Surgical Specialization in Various Fields',
          details: {
            subjects: ['Advanced Surgical Techniques', 'Surgical Anatomy', 'Operative Procedures', 'Post-operative Care', 'Surgical Research', 'Medical Technology'],
            duration: '3 Years',
            careerPaths: ['Surgeon', 'Surgical Consultant', 'Department Head', 'Medical College Professor', 'Surgical Researcher', 'Hospital Administrator'],
            eligibility: 'MBBS degree with NEET PG qualification, completion of internship',
            topColleges: ['AIIMS Delhi', 'PGI Chandigarh', 'JIPMER Puducherry', 'SGPGI Lucknow', 'CMC Vellore'],
            futureScope: 'Highly specialized surgical practice with excellent earning potential. Opportunities in complex surgeries, medical research, and teaching.',
            examinations: ['NEET PG', 'State PG Medical Entrance Tests'],
            averageFees: '₹50,000 - ₹15,00,000 per year',
            jobOpportunities: 'Surgeon (₹25-80 LPA), Senior Consultant (₹40-2 Cr+ per year), Professor (₹20-50 LPA)'
          }
        },
        {
          name: 'M.Sc - Master of Science',
          description: 'Research-oriented Advanced Science Studies',
          details: {
            subjects: ['Advanced Scientific Concepts', 'Research Methodology', 'Laboratory Techniques', 'Data Analysis', 'Scientific Writing', 'Specialized Subject Knowledge'],
            duration: '2 Years',
            careerPaths: ['Research Scientist', 'Laboratory Manager', 'Quality Control Analyst', 'PhD Preparation', 'Science Teacher', 'Technical Writer'],
            eligibility: 'B.Sc degree in relevant field with minimum 50% marks',
            topColleges: ['IISc Bangalore', 'JNU Delhi', 'University of Hyderabad', 'Pune University', 'Delhi University'],
            futureScope: 'Research and development opportunities in various scientific fields. Foundation for PhD and academic career. Growing demand in biotechnology, environmental science, and data science.',
            examinations: ['University entrance tests', 'NET/SET for fellowship', 'GATE (for some specializations)'],
            averageFees: '₹50,000 - ₹3,00,000 for 2 years',
            jobOpportunities: 'Research Scientist (₹4-12 LPA), Lab Manager (₹6-15 LPA), Quality Analyst (₹3-10 LPA)'
          }
        }
      ]
    }
  ];

  const handleBranchClick = (levelId, branch) => {
    setSelectedLevel({ levelId, branch });
  };

  return (
    <section className="section">
      <div className="section-container">
        <div className="section-header">
          <h2>Comprehensive Education Guidance</h2>
          <p>Detailed guidance for every educational milestone with comprehensive course information, career prospects, and industry insights</p>
        </div>

        <div className="education-levels">
          {educationLevels.map(level => (
            <div key={level.id} className="level-card">
              <div className="level-header">
                <div className="level-icon">{level.icon}</div>
                <h3>{level.title}</h3>
              </div>
              <div className="branches">
                {level.branches.map((branch, index) => (
                  <div 
                    key={index} 
                    className="branch-item"
                    onClick={() => handleBranchClick(level.id, branch)}
                  >
                    <h4>{branch.name}</h4>
                    <p>{branch.description}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {selectedLevel && (
          <div className="education-details">
            <h3>{selectedLevel.branch.name} - Comprehensive Information</h3>
            <div className="detail-grid">
              <div className="detail-card">
                <h4>📚 Curriculum & Subjects</h4>
                <ul>
                  {selectedLevel.branch.details.subjects.map((subject, index) => (
                    <li key={index}>{subject}</li>
                  ))}
                </ul>
              </div>
              
              <div className="detail-card">
                <h4>⏱️ Course Information</h4>
                <ul>
                  <li><strong>Duration:</strong> {selectedLevel.branch.details.duration}</li>
                  <li><strong>Eligibility:</strong> {selectedLevel.branch.details.eligibility}</li>
                  <li><strong>Average Fees:</strong> {selectedLevel.branch.details.averageFees}</li>
                </ul>
              </div>
              
              <div className="detail-card">
                <h4>🎯 Career Opportunities</h4>
                <ul>
                  {selectedLevel.branch.details.careerPaths.map((path, index) => (
                    <li key={index}>{path}</li>
                  ))}
                </ul>
              </div>
              
              <div className="detail-card">
                <h4>🏫 Top Institutions</h4>
                <ul>
                  {selectedLevel.branch.details.topColleges.map((college, index) => (
                    <li key={index}>{college}</li>
                  ))}
                </ul>
              </div>
              
              <div className="detail-card">
                <h4>📝 Entrance Examinations</h4>
                <ul>
                  {selectedLevel.branch.details.examinations.map((exam, index) => (
                    <li key={index}>{exam}</li>
                  ))}
                </ul>
              </div>
              
              <div className="detail-card">
                <h4>💼 Job Opportunities & Salary</h4>
                <p style={{ marginBottom: '1rem' }}>{selectedLevel.branch.details.jobOpportunities}</p>
              </div>
              
              <div className="detail-card" style={{ gridColumn: 'span 2' }}>
                <h4>🚀 Future Scope & Industry Outlook</h4>
                <p>{selectedLevel.branch.details.futureScope}</p>
              </div>
            </div>
          </div>
        )}

        <div style={{ 
          background: 'linear-gradient(135deg, #f8fafc, #e2e8f0)', 
          padding: '3rem', 
          borderRadius: '16px', 
          marginTop: '3rem' 
        }}>
          <h3 style={{ fontSize: '1.8rem', marginBottom: '2rem', color: '#1e293b', textAlign: 'center' }}>
            💡 Education Planning Tips
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
            <div style={{ background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)' }}>
              <h4 style={{ color: '#059669', marginBottom: '1rem', fontSize: '1.2rem' }}>🎯 Choose Based on Interest</h4>
              <p style={{ color: '#64748b', lineHeight: '1.6' }}>Select your stream based on your genuine interests and aptitude rather than peer pressure or family expectations.</p>
            </div>
            <div style={{ background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)' }}>
              <h4 style={{ color: '#059669', marginBottom: '1rem', fontSize: '1.2rem' }}>📊 Research Career Prospects</h4>
              <p style={{ color: '#64748b', lineHeight: '1.6' }}>Thoroughly research the career opportunities, job market, and growth potential in your chosen field.</p>
            </div>
            <div style={{ background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)' }}>
              <h4 style={{ color: '#059669', marginBottom: '1rem', fontSize: '1.2rem' }}>💰 Consider Financial Aspects</h4>
              <p style={{ color: '#64748b', lineHeight: '1.6' }}>Evaluate the course fees, duration, and potential return on investment when making your decision.</p>
            </div>
            <div style={{ background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)' }}>
              <h4 style={{ color: '#059669', marginBottom: '1rem', fontSize: '1.2rem' }}>🎓 Plan for Entrance Exams</h4>
              <p style={{ color: '#64748b', lineHeight: '1.6' }}>Start preparing early for entrance examinations and understand the admission process for your target institutions.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationGuidance;