import React, { useState } from 'react'
import Layout from '../components/Layout'
import { Button, Col, Container, Modal, Row } from 'react-bootstrap'
import { GiLovers } from "react-icons/gi";
import { GoPlus } from "react-icons/go";

import GalleryImg from '../images/photoshoot (13).jpg';
import GalleryImg1 from '../images/photoshoot (14).jpg';
import GalleryImg2 from '../images/photoshoot (16).jpg';
import GalleryImg3 from '../images/photoshoot (19).jpg';
import GalleryImg4 from '../images/photoshoot (20).jpg';

export default function Gallery() {
  const [showModal, setShowModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState('');

  const handleOpenModal = (img) => {
    setSelectedImage(img);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedImage('');
  };

  const galleryImages = [
    GalleryImg,
    GalleryImg1,
    GalleryImg2,
    GalleryImg3,
    GalleryImg4
  ];

  return (
    <Layout>
      <div className='Gallery'>
        <Container className="py-5 background">
          <Row className="justify-content-center">
            <Col className="text-center pt-md-5 pb-md-5">
              <h2 className="mb-4 display-1">
                Lets Celebrate Your Love
              </h2>
              <Button href="/#" size="lg" className="px-4 GalleryBtn">
                Join With Us
              </Button>
            </Col>
          </Row>
        </Container>
      </div>

      <Container>
        <div className="Gallery_title text-center mb-5 mt-5">
          <div className="Gallery_icon mb-2">
            <GiLovers />
          </div>
          <h2 className="display-4">Sweet Captured Moments</h2>
        </div>

        <Row className="g-4 justify-content-center mb-4">
          {/* First 3 images - 4 columns each */}
          {galleryImages.slice(0, 3).map((img, idx) => (
            <Col key={idx} xs={12} sm={6} md={4}>
              <div className="img-holder position-relative">
                <div className="react-fancybox">
                  <div className="thumbnail">
                    <img src={img} alt="gallery" className="img-fluid" />
                  </div>
                </div>
                <div className="hover-overlay" onClick={() => handleOpenModal(img)} style={{ cursor: 'pointer' }}>
                  <GoPlus size={32} />
                </div>
              </div>
            </Col>
          ))}
        </Row>

        <Row className="g-4 justify-content-center">
          {/* Next 2 images - 6 columns each */}
          {galleryImages.slice(3).map((img, idx) => (
            <Col key={idx + 3} xs={12} sm={6} md={6}>
              <div className="img-holder position-relative">
                <div className="react-fancybox">
                  <div className="thumbnail">
                    <img src={img} alt="gallery" className="img-fluid" />
                  </div>
                </div>
                <div className="hover-overlay" onClick={() => handleOpenModal(img)} style={{ cursor: 'pointer' }}>
                  <GoPlus size={32} />
                </div>
              </div>
            </Col>
          ))}
        </Row>

        {/* Modal to show enlarged image */}
        <Modal show={showModal} onHide={handleCloseModal}>
          <Modal.Header closeButton>
          </Modal.Header>
          <Modal.Body closeButton>
            <img src={selectedImage} alt="Full View" className="img-fluid w-100" />
          </Modal.Body>
        </Modal>
      </Container>
    </Layout>
  )
}
