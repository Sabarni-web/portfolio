"use client";

import { useState } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { motion, AnimatePresence } from 'framer-motion';

export default function Achievements() {
  const [activeTab, setActiveTab] = useState('hack1');

  const hackathon1Images = [
    { src: "/images/trophy.jpeg", alt: "Hackathon Win Moment 1" },
    { src: "/images/trophyy.jpeg", alt: "Hackathon Win Moment 2" },
    { src: "/images/trophyyy.jpeg", alt: "Hackathon Win Moment 3" },
  ];

  const hackathon2Images = [
    { src: "/images/hack1.jpeg", alt: "AI Hackathon Moment 1" },
    { src: "/images/hack2.jpeg", alt: "AI Hackathon Moment 2" },
    { src: "/images/hack3.jpeg", alt: "AI Hackathon Moment 3" },
  ];

  const hackathon3Images = [
    { src: "/images/dh2.jpeg", alt: "Dehradun Hackathon Moment 1" },
    { src: "/images/dh3.jpeg", alt: "Dehradun Hackathon Moment 2" },
    { src: "/images/dh4.jpeg", alt: "Dehradun Hackathon Moment 3" },
    { src: "/images/dh5.jpeg", alt: "Dehradun Hackathon Moment 4" },
  ];

  const bookPublishImages = [
    { src: "/images/bookpublish1.jpeg", alt: "Book Published Moment 1" },
    { src: "/images/bookpublish2.png", alt: "Book Published Moment 2" },
  ];

  const achievementsData = [
    {
      id: 'hack1',
      shortTitle: 'College Hackathon',
      badgeText: '2nd Position',
      badgeStyle: { color: '#ec4899', backgroundColor: 'rgba(236, 72, 153, 0.15)' },
      title: 'College Tech Hackathon',
      description: 'Our team secured the 2nd position in our college hackathon! It was an incredible experience working together to build a functional solution under a strict deadline. Here are some moments from the event.',
      images: hackathon1Images,
      aspectRatio: 'auto',
      objectFit: 'cover',
      colProps: { xs: 12, md: 4 }
    },
    {
      id: 'hack2',
      shortTitle: 'AI Hackathon',
      badgeText: 'Participant',
      badgeStyle: { color: '#0dcaf0', backgroundColor: 'rgba(13, 202, 240, 0.15)' },
      title: 'AI Hackathon @ Heritage Institute',
      description: 'Diving into the world of Artificial Intelligence by participating in an AI hackathon at Heritage Institute of Technology. Expanding my horizons beyond traditional web development!',
      images: hackathon2Images,
      aspectRatio: '16/9',
      objectFit: 'cover',
      colProps: { xs: 12, md: 4 }
    },
    {
      id: 'hack3',
      shortTitle: 'Dehradun Hackathon',
      badgeText: 'Participant',
      badgeStyle: { color: '#198754', backgroundColor: 'rgba(25, 135, 84, 0.15)' },
      title: 'National Hackathon @ Dehradun',
      description: 'Took part in a highly competitive national level hackathon in Dehradun. It was a great opportunity to connect with brilliant minds across the country.',
      images: hackathon3Images,
      aspectRatio: '4/3',
      objectFit: 'cover',
      colProps: { xs: 12, sm: 6, lg: 3 }
    },
    {
      id: 'book',
      shortTitle: 'Book Published',
      badgeText: 'Author',
      badgeStyle: { color: '#d97706', backgroundColor: 'rgba(255, 193, 7, 0.15)' },
      title: 'My First Book',
      description: 'Authored and published a book, turning a passion for writing into reality. A milestone that I hold very close to my heart.',
      images: bookPublishImages,
      aspectRatio: 'auto',
      objectFit: 'contain',
      colProps: { xs: 12, md: 6 }
    }
  ];

  const activeAchievement = achievementsData.find(a => a.id === activeTab);

  return (
    <section id="achievements" className="section-padding position-relative z-1 mb-5">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-5"
        >
          <h2 className="display-5 fw-bold mb-3">My <span className="text-gradient">Achievements</span></h2>
          <p className="text-muted max-w-2xl mx-auto">Moments from recent hackathons where I collaborated, learned, and competed.</p>
        </motion.div>

        {/* Dynamic Tabs Menu */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="d-flex flex-wrap justify-content-center gap-2 gap-md-3 mb-5"
        >
          {achievementsData.map((achievement) => (
            <button
              key={achievement.id}
              onClick={() => setActiveTab(achievement.id)}
              className={`btn px-4 py-2 rounded-pill fw-medium transition-all ${
                activeTab === achievement.id 
                  ? 'btn-primary shadow border-0 text-white' 
                  : 'btn-outline-secondary bg-transparent bg-opacity-10'
              }`}
              style={
                activeTab !== achievement.id
                  ? { borderColor: 'rgba(255,255,255,0.1)', color: 'var(--bs-primary)' }
                  : { background: 'linear-gradient(135deg, var(--bs-primary), #a855f7)' }
              }
            >
              {achievement.shortTitle}
            </button>
          ))}
        </motion.div>

        {/* Dynamic Content Area */}
        <div className="achievement-content-wrapper" style={{ minHeight: '400px' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeAchievement.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
            >
              <div className="mb-4 pb-4">
                <Row className="align-items-center mb-4">
                  <Col lg={12} className="text-center text-md-start">
                    <div className="d-flex flex-column flex-md-row align-items-center gap-3 mb-3">
                      <div className="px-3 py-1 rounded fw-bold" style={activeAchievement.badgeStyle}>
                        {activeAchievement.badgeText}
                      </div>
                      <h3 className="h3 mb-0 fw-bold">{activeAchievement.title}</h3>
                    </div>
                    <p className="text-muted fs-5">
                      {activeAchievement.description}
                    </p>
                  </Col>
                </Row>

                <Row className="g-4 justify-content-center">
                  {activeAchievement.images.map((img, idx) => (
                    <Col {...activeAchievement.colProps} key={`${activeAchievement.id}-${idx}`}>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.4, delay: idx * 0.1 }}
                        className="gallery-img-container shadow-lg h-100"
                        style={{ aspectRatio: activeAchievement.aspectRatio }}
                      >
                        <img 
                          src={img.src} 
                          alt={img.alt} 
                          className="gallery-img w-100 h-100 rounded" 
                          style={{ objectFit: activeAchievement.objectFit }} 
                        />
                        <div className="gallery-caption fw-medium">
                          {img.alt}
                        </div>
                      </motion.div>
                    </Col>
                  ))}
                </Row>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </Container>
    </section>
  );
}
