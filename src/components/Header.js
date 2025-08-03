import React from "react";
import { Navbar, Nav, Container, Button as BootstrapButton } from "react-bootstrap";
import { Link, useLocation } from "react-router-dom";
import { GiLovers } from "react-icons/gi";
import { FaArrowUp } from "react-icons/fa";
import Button from "../components/Button"; 


export default function Header() {
  const location = useLocation();

  return (
    <>
      <Navbar collapseOnSelect expand="lg" className="header_navbar sticky-top">
        <Container>
          <Navbar.Brand>
            <Link to="/" className="navbar_brand">
              <span className="display-5 my_text">My</span>
              <span className="display-5 love_text">
                Love <GiLovers />
              </span>
            </Link>
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="responsive-navbar-nav" />
          <Navbar.Collapse id="responsive-navbar-nav">
            <Nav className="m-auto gap-lg-4 gap-2">
              {[
                { path: "/", label: "Home" },
                { path: "/Couple", label: "Couple" },
                { path: "/Story", label: "Story" },
                { path: "/Gallery", label: "Gallery" },
                { path: "/Events", label: "Events" },
                { path: "/Blog", label: "Blog" },
              ].map(({ path, label }) => (
                <Link
                  key={path}
                  className={`nav-link pb-lg-4 mt-lg-4 mb-2 ${location.pathname === path ? "active" : ""
                    }`}
                  to={path}
                >
                  {label}
                </Link>
              ))}
            </Nav>
            <Nav>
              <Button label="Attend Now" className="custom-btn" />
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Scroll to top floating button */}
      <div
        className="floating_button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        title="Back to top"
      >
        <FaArrowUp />
      </div>
    </>
  );
}
