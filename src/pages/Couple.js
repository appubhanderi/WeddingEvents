import React from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import Layout from '../components/Layout'
import { FaFacebookF, FaTwitter, FaInstagram, FaPinterestP } from "react-icons/fa";
import CoupleImg from '../images/photoshoot (15).jpg';
import CoupleImg1 from '../images/photoshoot (18).jpg';
import CoupleShapes from '../images/shape-2.png';
import CoupleShapes1 from '../images/shape-4.png';

export default function Couple() {
  return (
    <Layout>
      <Container>
        <Row className="align-items-center justify-content-center pt-3">
          <Col md={12}>
            <div className="couple_area">

              {/* Bride */}
              <div className="couple_item bride">
                <Row className="align-items-center">
                  <Col md={4}>
                    <div className="couple_img">
                      <img src={CoupleImg} className="couple_Bride img-fluid w-100" alt="Bride" />
                      <img src={CoupleShapes} className="couple_shapeLeft" alt="Shape" />
                    </div>
                  </Col>
                  <Col md={8}>
                    <div className="couple_text p-lg-4">
                      <h3 className='display-3'>Jenny Wilson</h3>
                      <p className='text-start'>Jenny Wilson is a charming, kind-hearted, and creative woman with a passion for life.
                        She believes in spreading love and positivity wherever she goes. Her graceful personality,
                        warm smile, and caring nature always leave a lasting impression. Jenny enjoys traveling,
                        exploring new cultures, and capturing beautiful memories. She is a true believer in simple
                        joys, meaningful connections, and celebrating every little moment with loved ones.</p>
                      <div className="couple_socialIcon d-flex gap-3">
                        <a href="/"><FaFacebookF /></a>
                        <a href="/"><FaTwitter /></a>
                        <a href="/"><FaInstagram /></a>
                        <a href="/"><FaPinterestP /></a>
                      </div>
                    </div>
                  </Col>
                </Row>
              </div>

              {/* Groom */}
              <div className="couple_item groom">
                <Row className="align-items-center">
                  <Col md={8} className="order-md-1 order-2">
                    <div className="couple_text text-md-end p-lg-4">
                      <h3 className='display-3'>Leslie Alexander</h3>
                      <p className='text-end'>Leslie Alexander is an ambitious, joyful, and humble person who finds
                        happiness in the simplest things. He loves spending time with family and friends,
                        always bringing laughter and good vibes around him. With a positive mindset and a caring heart,
                        Leslie values respect, trust, and togetherness. He enjoys music, adventures,
                        and creating unforgettable memories that make life truly special.</p>
                      <div className="couple_socialIcon d-flex justify-content-md-end gap-3">
                        <a href="/"><FaFacebookF /></a>
                        <a href="/"><FaTwitter /></a>
                        <a href="/"><FaInstagram /></a>
                        <a href="/"><FaPinterestP /></a>
                      </div>
                    </div>
                  </Col>
                  <Col md={4} className="order-md-2 order-1">
                    <div className="couple_img">
                      <img src={CoupleImg1} className="couple_Bride img-fluid w-100" alt="Groom" />
                      <img src={CoupleShapes1} className="couple_shapeRight" alt="Shape" />
                    </div>
                  </Col>
                </Row>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </Layout>
  )
}
