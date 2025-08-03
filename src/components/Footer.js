import React from 'react';
import { Container, Row, Col, Form, Button as BootstrapButton } from 'react-bootstrap';
import { FaFacebookF, FaTwitter, FaInstagram, FaPinterestP, FaPhoneAlt } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { IoMdMail } from "react-icons/io";
import { GiLovers } from "react-icons/gi";
import Button from "../components/Button"; // Custom Button

export default function Footer() {
  return (
    <footer>
      <div className="wpo-upper-footer">
        <Container>
          <Row className='pt-5 pb-5'>
            <Col xs={12} md={6} lg={3}>
              <div className="widget">
                <div className="widget-title mb-3">
                  <a className="logo" style={{ textDecoration: 'none' }} href="/">
                    <span className="display-6 my_text">My</span>
                    <span className="display-6 love_text">Love <GiLovers /></span>
                  </a>
                </div>
                <p>Blandit ipsum arcu donec auctor a, turpis vitae. Egestas pretium euenim non euoeu dignissim nulla nunc quisque</p>
                <div className="Footer_socialIcon d-flex gap-3">
                  <a href="/"><FaFacebookF /></a>
                  <a href="/"><FaTwitter /></a>
                  <a href="/"><FaInstagram /></a>
                  <a href="/"><FaPinterestP /></a>
                </div>
              </div>
            </Col>

            <Col xs={12} md={6} lg={3}>
              <div className="widget link-widget pt-3">
                <div className="widget-title mb-3">
                  <h3 className='fs-4'>Information</h3>
                </div>
                <ul>
                  <li><a href="/about">About Us</a></li>
                  <li><a href="/blog">Latest News</a></li>
                  <li><a href="/accomodation">Accomodation</a></li>
                  <li><a href="/story">Our story</a></li>
                </ul>
              </div>
            </Col>

            <Col xs={12} md={6} lg={3}>
              <div className="widget wpo-service-link-widget pt-3">
                <div className="widget-title mb-3">
                  <h3 className='fs-4'>Contact Us</h3>
                </div>
                <div className="contact-ft">
                  <ul>
                    <li><IoMdMail className='me-2' />Mylove@gmail.com</li>
                    <li><FaPhoneAlt className='me-2' />+888 (123) 869523</li>
                    <li><FaLocationDot className='me-2' />New York – 1075 Firs Avenue</li>
                  </ul>
                </div>
              </div>
            </Col>

            <Col xs={12} md={6} lg={3}>
              <div className="widget newsletter pt-3">
                <div className="widget-title mb-3">
                  <h3 className='fs-4'>Newsletter</h3>
                </div>
                <Form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                  <Form.Control
                    type="email"
                    placeholder="Email"
                    required
                    className="newsletter-input"
                    aria-label="Email"
                  />
                  <Button type="submit" label="Subscribe" className="custom-btn footer_btn" />
                </Form>
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      <div className="wpo-lower-footer">
        <Container>
          <Row>
            <Col xs={12} className="text-center">
              <p className="copyright">
                © 2022 Mylove Template. Design By wpOceans. All Rights Reserved.
              </p>
            </Col>
          </Row>
        </Container>
      </div>
    </footer>
  );
}
