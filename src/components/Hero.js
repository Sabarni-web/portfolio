"use client";

import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section id="home" className="min-vh-100 d-flex align-items-center position-relative">
      <Container>
        <Row className="align-items-center">
          <Col lg={8} className="mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-muted mb-3 fs-5 fw-medium letter-spacing-1">HELLO THERE, I'M</h2>
              <h1 className="display-2 fw-bolder mb-4">
                <span className="text-gradient">Sabarni Mukherjee</span>
              </h1>
              <p className="lead mb-5 text-muted px-lg-5">
                A passionate Web Developer & 2nd Year Diploma CSE student at Brainware University. I love building beautiful, modern, and interactive web experiences.
              </p>
              
              <div className="d-flex gap-3 justify-content-center">
                <a href="#about" className="btn btn-custom">More About Me</a>
                <a href="#achievements" className="btn btn-outline-custom">View My Work</a>
              </div>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
