import React, { useContext } from "react";
import { Button, Container, Nav, Navbar } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";
import { AuthContext } from "../../../AuthProviders/AuthProviders";

const NavigationBar = () => {
  const { user, logOut } = useContext(AuthContext);

  const handleLogOut = () => {
    logOut().catch(() => {});
  };

  return (
    <Container>
      <Navbar collapseOnSelect expand="lg" bg="light" variant="light">
        <Container>
          <Navbar.Toggle aria-controls="responsive-navbar-nav" />
          <Navbar.Collapse id="responsive-navbar-nav">
            <Nav className="mx-auto">
              <Nav.Link as={Link} to="/category/0">
                Home
              </Nav.Link>
              <Nav.Link as={Link} to="/about">
                About
              </Nav.Link>
              <Nav.Link as={Link} to="/career">
                Career
              </Nav.Link>
            </Nav>
            <Nav className="align-items-center gap-2">
              {user && (
                <FaUserCircle
                  style={{ fontSize: "2rem" }}
                  title={user.displayName || user.email || "User"}
                />
              )}

              {user ? (
                <Button onClick={handleLogOut} variant="dark">
                  Logout
                </Button>
              ) : (
                <Button as={Link} to="/login" variant="dark">
                  Login
                </Button>
              )}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </Container>
  );
};

export default NavigationBar;
