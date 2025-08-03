import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { FaDove } from 'react-icons/fa';
import Layout from '../components/Layout';
import Slider from "react-slick";

import EventsImg from '../images/download (1).png';
import EventsImg1 from '../images/download (2).png';
import EventsImg2 from '../images/download (3).png';
import EventsImg3 from '../images/download (4).png';
import EventsImg4 from '../images/download (5).png';

export default function Events() {
  const events = [
    {
      title: "The Reception",
      time: "Monday, 25 Sep, 2022 1:00 PM – 4:30 PM",
      location: "Estern Star Plaza, Road 123, USA",
      phone: "+1 234-567-8910",
    },
    {
      title: "The Ceremony",
      time: "Monday, 25 Sep, 2022 1:00 PM – 4:30 PM",
      location: "Estern Star Plaza, Road 123, USA",
      phone: "+1 234-567-8910",
    },
    {
      title: "Wedding Party",
      time: "Monday, 25 Sep, 2022 1:00 PM – 4:30 PM",
      location: "Estern Star Plaza, Road 123, USA",
      phone: "+1 234-567-8910",
    },
  ];

  const settings = {
    dots: true,
    infinite: true,
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: true,
    speed: 2000,
    autoplaySpeed: 3000,
    cssEase: "linear",
    responsive: [
      {
        breakpoint: 992,
        settings: { slidesToShow: 2 }
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 1 }
      }
    ]
  };

  return (
    <Layout>
      <section  className='Events'>
        <Container className=" text-center ">
          <Row className='justify-content-center pt-3 pb-3'>
            <div className="text-center ">
              <div className="Events_title_icon">
                <FaDove size={32} color="#ffff" />
              </div>
            </div>
            <h2 className="display-4">When & Where</h2>
            {events.map((event, idx) => (
              <Col lg={4} md={6} xs={12} key={idx} className='mt-4'>
                <div className="Events_item  text-center p-4">
                  <h3 className="m-0 fs-1">{event.title}</h3>
                  <img
                    src="https://mylove-react.wpocean.com/static/media/shape.a1b437919cae59511946.svg"
                    className="img-fluid my-3"
                    alt="Decorative Shape"
                    style={{ maxWidth: "150px" }}
                  />
                  <ul className="list-unstyled mt-2 mb-3">
                    <li>{event.time}</li>
                    <li>{event.location}</li>
                    <li>{event.phone}</li>
                  </ul>
                  <Button variant="outline-danger" size="sm">
                    See Location
                  </Button>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
      <Container>
        <Row>
          <Col className="Events_slider mb-5 mt-5">
            <Slider {...settings}>
              {[EventsImg, EventsImg1, EventsImg2, EventsImg3, EventsImg4].map((imgSrc, index) => (
                <div key={index} className="p-2 Events_sliderBox">
                  <img src={imgSrc} className="img-fluid rounded slider-img" alt={`Event ${index + 1}`} />
                </div>
              ))}
            </Slider>
          </Col>
        </Row>
      </Container>
    </Layout>
  );
}
