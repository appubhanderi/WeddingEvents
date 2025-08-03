import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaDove } from 'react-icons/fa';
import Layout from '../components/Layout';
import StoryImg1 from '../images/photoshoot (12).jpg';
import StoryImg2 from '../images/photoshoot (11).jpg';
import StoryImg3 from '../images/photoshoot (17).jpg';


export default function Story() {
  return (
    <Layout>
      <Container className='story-section pt-3'>
        <Row className="justify-content-center">
          <Col lg={12} style={{ overflow: 'hidden' }}>
            <div className="story_title">
              <div className="story_icon">
                <span className="story_border_line story_left_border">
                  <FaDove />
                </span>
                <h2 className='display-3'>Our Sweet Story</h2>
                <span className="story_border_line story_right_border">
                  <FaDove className="flip-horizontal" />
                </span>
              </div>
            </div>
          </Col>
        </Row>
        <Row>
          <Col xs={12}>
            <div className="story-timeline">

              {/* First Meet */}
              <div>
                <Row className="align-items-center justify-content-center p-lg-5 p-3">
                  <Col lg={6} xs={12} className='p-0'>
                    <div className="StoryImg fadeInLeftSlow mb-3">
                      <img src={StoryImg1} className=" img-fluid w-100" alt="story" />
                    </div>
                  </Col>
                  <Col lg={6} xs={12} className='p-0 ' style={{ maxWidth: 'max-content' }}>
                    <div className="story-text fadeInRightSlow">
                      <h3>First Time We Meet</h3>
                      <span className="date">19 Jan 2018</span>
                      <div className="line-shape">
                        <div className="outer-ball">
                          <div className="inner-ball"></div>
                        </div>
                      </div>
                      <p className='fs-5'>We first met on a day that felt like destiny. From the very first glance,
                        it felt special—like two paths gently crossing. Conversation flowed, laughter echoed,
                        and something magical sparked. That beautiful moment marked the beginning of
                        a story we’d carry in our hearts forever.</p>
                    </div>
                  </Col>
                </Row>
              </div>

              {/* First Date */}
              <div>
                <Row className="align-items-center justify-content-center p-lg-5 p-3">
                  <Col lg={6} xs={12} className="order-lg-1 order-2 p-0" >
                    <div className="story-text fadeInLeftSlow Our_First_Date">
                      <h3>Our First Date</h3>
                      <span className="date">22 May 2021</span>
                      <div className="line-shape s2">
                        <div className="outer-ball"><div className="inner-ball"></div></div>
                      </div>
                      <p className='fs-5'>Our first date was filled with laughter, soft glances, and endless conversation.
                        Every moment felt light, genuine, and beautifully natural. As the sun set,
                        we knew this was more than coincidence—it was connection.
                        That evening left a mark on our hearts, shaping the love we cherish today.</p>
                    </div>
                  </Col>
                  <Col lg={6} xs={12} className="order-lg-2 order-1 p-0">
                    <div className="fadeInRightSlow mb-3">
                      <img src={StoryImg2} className=" img-fluid w-100" alt="story" />
                    </div>
                  </Col>
                </Row>
              </div>

              {/* Proposal */}
              <div>
                <Row className="align-items-center justify-content-center p-lg-5 p-3">
                  <Col lg={6} xs={12} className='p-0'>
                    <div className="StoryImg fadeInLeftSlow mb-3">
                      <img src={StoryImg3} className=" img-fluid w-100" alt="story" />
                    </div>
                  </Col>
                  <Col lg={6} xs={12} className='p-0' style={{ maxWidth: 'max-content' }}>
                    <div className="story-text fadeInRightSlow">
                      <h3>She Said Yes!</h3>
                      <span className="date">15 June 2022</span>
                      <div className="line-shape">
                        <div className="outer-ball"><div className="inner-ball"></div></div>
                      </div>
                      <p className='fs-5'>With trembling hands and a heart full of hope, I asked the question that would change
                        our lives forever. Her eyes sparkled, her smile said
                        it all—and then came the words I’ll never forget.That one “yes”
                        became the beginning of our forever love story.</p>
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
