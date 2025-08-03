import React, { useEffect, useState } from 'react'
import Layout from '../components/Layout'
import { Col, Container, Row } from 'react-bootstrap'
import { CiPlay1 } from "react-icons/ci";
import HomeHeart from '../images/shape.png';
import HomeCouple from '../images/home.png';

export default function Home() {
  const weddingDate = new Date('2026-12-08T00:00:00').getTime(); // Fixed date to 2026
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = weddingDate - now;

      if (difference < 0) {
        clearInterval(interval);
        return;
      }

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((difference % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <Layout>
      <Container fluid className='pt-3'>
        <Row className="align-items-center">
          {/* Left Content */}
          <Col lg={6} md={6} sm={12} className='mb-5'>
            <div className='ps-4 col-md-6'>
              <img src={HomeHeart} className="img-fluid " alt="Heart Shape" />
            </div>
            <div className='ps-4 text-center text-md-start'>
              <h1 className='display-3 Bridal_name'>Alexander <span className='display-1'>&</span> Jenny</h1>
              <p className='fs-4 text-uppercase'>We Are Getting Married Dec 8, 2026</p>
            </div>

            {/* Countdown Timer */}
            <Row className="countdown_timer text-center">
              {["Days", "Hours", "Min", "Sec"].map((label, index) => {
                const timeValues = [timeLeft.days, timeLeft.hours, timeLeft.minutes, timeLeft.seconds];
                return (
                  <Col key={index} xs={6} md={3} className="mb-3" >
                    <div className={`time_box${index + 1} p-4 time_box`}>
                      <h3 className='count'>{timeValues[index]}</h3>
                      <span className="time_label">{label}</span>
                    </div>
                  </Col>
                );
              })}
            </Row>
          </Col>

          {/* Right Image */}
          <Col lg={6} md={6} sm={12}>
            <div>
              <img src={HomeCouple} className="img-fluid w-100" alt="Couple Image" />
            </div>
          </Col>
        </Row>
      </Container>
      <Container fluid>
        <Row>
          <Col lg={12} md={12} sm={12} className='p-0'>
            <div className='HomeVideo'>
              <a className='HomeVideoPlayButton' href="/"><CiPlay1 /></a>
            </div>
          </Col>
        </Row>
      </Container>
    </Layout>
  )
}
