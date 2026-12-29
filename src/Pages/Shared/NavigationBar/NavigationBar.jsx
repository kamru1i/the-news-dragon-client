import React, { useContext, useState } from "react";
import { Badge, Button, Container, Image, Nav, Navbar } from "react-bootstrap";
import { Link, NavLink } from "react-router-dom";
import { FaMoon, FaSun, FaUserCircle } from "react-icons/fa";
import { AuthContext } from "../../../AuthProviders/AuthProviders";
import { useTheme } from "../../../Contexts/ThemeProvider";
import { useBookmarks } from "../../../Contexts/BookmarksProvider";

const NavigationBar = () => {
  const { user, logOut } = useContext(AuthContext);
  const { theme, toggleTheme } = useTheme();
  const { bookmarks } = useBookmarks();
  const [imgFailed, setImgFailed] = useState(false);

  const handleLogOut = () => {
    setImgFailed(false);
    logOut().catch(() => {});
  };

  return (
    <Container>
      <Navbar
        collapseOnSelect
        expand="lg"
        className="bg-body-tertiary border rounded px-3 my-3"
      >
        <Navbar.Brand
          as={Link}
          to="/category/0"
          className="fw-bold text-danger d-lg-none"
        >
          News Dragon
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="mx-auto gap-1">
            <Nav.Link as={NavLink} to="/category/0">
              Home
            </Nav.Link>
            <Nav.Link
              as={NavLink}
              to="/bookmarks"
              className="d-inline-flex align-items-center gap-1"
            >
              Saved
              {bookmarks.length > 0 && (
                <Badge bg="danger" pill>
                  {bookmarks.length}
                </Badge>
              )}
            </Nav.Link>
            <Nav.Link as={NavLink} to="/about">
              About
            </Nav.Link>
            <Nav.Link as={NavLink} to="/career">
              Career
            </Nav.Link>
          </Nav>
          <Nav className="align-items-center gap-2">
            <Button
              variant="outline-secondary"
              size="sm"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className="d-inline-flex align-items-center justify-content-center"
              style={{ width: "36px", height: "34px" }}
            >
              {theme === "dark" ? <FaSun /> : <FaMoon />}
            </Button>

            {user && (
              <div className="d-flex align-items-center gap-2">
                {user.photoURL && !imgFailed ? (
                  <Image
                    src={user.photoURL}
                    alt={user.displayName || "User avatar"}
                    roundedCircle
                    width={34}
                    height={34}
                    style={{ objectFit: "cover" }}
                    onError={() => setImgFailed(true)}
                  />
                ) : (
                  <FaUserCircle
                    style={{ fontSize: "1.9rem" }}
                    title={user.displayName || user.email || "User"}
                  />
                )}
                <span className="small fw-medium d-none d-xl-inline">
                  {user.displayName || user.email}
                </span>
                {user.isDemo && (
                  <Badge bg="warning" text="dark">
                    Demo
                  </Badge>
                )}
              </div>
            )}

            {user ? (
              <Button onClick={handleLogOut} variant="danger" size="sm">
                Logout
              </Button>
            ) : (
              <Button as={Link} to="/login" variant="danger" size="sm">
                Login
              </Button>
            )}
          </Nav>
        </Navbar.Collapse>
      </Navbar>
    </Container>
  );
};

export default NavigationBar;
