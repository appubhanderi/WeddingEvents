import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import Layout from '../components/Layout';
import { FaDove } from 'react-icons/fa';

import BlogImg from '../images/photoshoot (4).jpg';
import BlogImg1 from '../images/photoshoot (6).jpg';
import BlogImg2 from '../images/photoshoot (7).jpg';


export default function Blog() {
    const blogItems = [
        {
            id: 1,
            title: "Wedding Bride Hair Style",
            author: "Loura Sweety",
            date: "25 Feb 2022",
            image: BlogImg,
            category: "Decoration",
            link: "#",
            description: "Elegant bridal hairstyle enhances your beauty, complements your dress, adds charm, and completes your perfect wedding day look with grace and confidence."
        },
        {
            id: 2,
            title: "Best Coupe Photography",
            author: "David Luis",
            date: "23 Feb 2022",
            image: BlogImg1,
            category: "Wedding",
            link: "#",
            description: "Capturing timeless love, candid smiles, heartfelt moments, and romantic memories  the best couple photography preserves emotions in frames that last forever."
        },
        {
            id: 3,
            title: "Wedding Photography Idea",
            author: "Jenefer Willy",
            date: "21 Feb 2022",
            image: BlogImg2,
            category: "Photography",
            link: "#",
            description: "Creative angles, dreamy lighting, candid moments, and emotional shots  wedding photography ideas that turn your big day into a timeless visual love story."
        }
    ];

    return (
        <Layout>
            <section className="blog_section section-padding pt-3">
                <Container>
                    <div className="blog_title text-center">
                        <div className="blog_title_icon">
                            <FaDove />
                        </div>
                        <h2 className="display-4">Read Our Wedding News</h2>
                    </div>
                    <div className="blog_items">
                        <Row className='justify-content-center'>
                            {blogItems.map(item => (
                                <Col key={item.id} lg={4} md={6} sm={12}>
                                    <div className="blog_item">
                                        <div className="blog_img">
                                            <img className="zoom-image" src={item.image} alt={item.title} />
                                            <div className="thumb">{item.category}</div>
                                        </div>
                                        <div className="blog_content">
                                            <h2><a href={item.link}>{item.title}</a></h2>
                                            <ul>
                                                <li>By <a className='blog_author ms-1 me-2' href={item.link}>{item.author}</a> {item.date}</li>
                                            </ul>
                                            <p>{item.description}</p>
                                            <a className="read-more" href={item.link}>Read More..</a>
                                        </div>
                                    </div>
                                </Col>
                            ))}
                        </Row>
                    </div>
                </Container>
            </section>
        </Layout>
    );
}
