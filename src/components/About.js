"use client";

import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaLaptopCode, FaDatabase } from 'react-icons/fa';

export default function About() {
  const activeSkills = [
    "React.js", "MongoDB", "Express.js", "Node.js", 
    "C", "C++", "JavaScript", "SQL", "HTML", "CSS", "Bootstrap"
  ];

  return (
    <section id="about" className="section-padding position-relative z-1">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-5"
        >
          <h2 className="display-5 fw-bold mb-3">About <span className="text-gradient">Me</span></h2>
          <p className="text-muted max-w-2xl mx-auto">My educational background and technical expertise.</p>
        </motion.div>

        <Row className="g-4 mb-5">
          <Col lg={6}>
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="glass-card p-4 h-100"
            >
              <div className="d-flex align-items-center mb-4 gap-3">
                <div className="bg-primary bg-opacity-25 p-3 rounded-circle text-primary">
                  <FaGraduationCap size={24} />
                </div>
                <h3 className="h4 mb-0 fw-bold">Education</h3>
              </div>
              <div className="ps-2 border-start border-primary border-3 ms-3">
                <h4 className="h5 fw-bold text-light">Diploma in Computer Science & Engineering</h4>
                <p className="text-gradient fw-medium mb-1">Brainware University</p>
                <p className="text-muted small">Current pursuing (2nd Year)</p>
                <p className="text-muted mt-3">
                  Currently in my second year, deeply engaged in learning core computer science concepts while practically applying them in modern web development projects and hackathons.
                </p>
              </div>
            </motion.div>
          </Col>

          <Col lg={6}>
             <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="glass-card p-4 h-100"
            >
               <div id="skills" className="d-flex align-items-center mb-4 gap-3">
                <div className="bg-secondary bg-opacity-25 p-3 rounded-circle" style={{color: '#a855f7'}}>
                  <FaLaptopCode size={24} />
                </div>
                <h3 className="h4 mb-0 fw-bold">Technical Skills</h3>
              </div>
              <p className="text-muted mb-4">
                I specialize in full-stack web development with the MERN stack alongside strong fundamental languages.
              </p>
              <div className="d-flex flex-wrap">
                {activeSkills.map((skill, idx) => (
                  <span key={idx} className="skill-badge">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
