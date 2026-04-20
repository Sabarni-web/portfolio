"use client";

import { Navbar, Nav, Container } from 'react-bootstrap';
import { useState, useEffect } from 'react';

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <Navbar 
      expand="lg" 
      fixed="top" 
      className={`transition-all duration-300 ${scrolled ? 'nav-glass py-2' : 'py-4'}`}
      style={{ transition: 'all 0.3s ease-in-out', backgroundColor: scrolled ? 'transparent' : 'transparent' }}
    >
      <Container>
        <Navbar.Brand href="#home" className="fw-bold fs-4 text-gradient">
          Sabarni.
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" className="border-0 shadow-none"/>
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto fw-medium">
            <Nav.Link href="#home" className="px-3">Home</Nav.Link>
            <Nav.Link href="#about" className="px-3">About</Nav.Link>
            <Nav.Link href="#skills" className="px-3">Skills</Nav.Link>
            <Nav.Link href="#achievements" className="px-3">Achievements</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
