import React from "react";
import { Button, Card, Container } from "react-bootstrap";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <Container className="py-5" style={{ maxWidth: "720px" }}>
      <Card className="p-4 shadow-sm bg-body-tertiary border">
        <Card.Body>
          <Card.Title as="h2" className="mb-3">
            About The News Dragon
          </Card.Title>
          <Card.Text className="text-secondary">
            <strong>The News Dragon</strong> is a full-stack news portal test
            and practice project built to demonstrate modern single-page
            application architecture, server-side search/filter/pagination,
            bookmarks, dark mode, protected reading flows, and Firebase
            Authentication.
          </Card.Text>
          <Card.Text className="text-secondary mb-4">
            The frontend runs on <strong>React 19</strong>,{" "}
            <strong>Vite 8</strong>, <strong>React Router v7</strong>,{" "}
            <strong>React-Bootstrap</strong>, and{" "}
            <strong>Firebase Auth</strong> (hosted on Firebase Hosting with
            GitHub Actions CI/CD), consuming a companion{" "}
            <strong>Express 5</strong> REST API hosted on{" "}
            <strong>Vercel</strong>.
          </Card.Text>
          <Button as={Link} to="/category/0" variant="danger">
            Back to News Feed
          </Button>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default About;
