import React from "react";
import { Button, Card, Container } from "react-bootstrap";
import { Link } from "react-router-dom";

const Career = () => {
  return (
    <Container className="py-5" style={{ maxWidth: "720px" }}>
      <Card className="p-4 shadow-sm bg-body-tertiary border">
        <Card.Body>
          <Card.Title as="h2" className="mb-3">
            Careers at The News Dragon
          </Card.Title>
          <Card.Text className="text-secondary">
            Thank you for your interest in joining our newsroom. As this is a
            demo news portal project, there are no live open positions at the
            moment.
          </Card.Text>
          <Card.Text className="text-secondary mb-4">
            Feel free to explore the source code on GitHub or browse the latest
            stories on the home feed.
          </Card.Text>
          <Button as={Link} to="/category/0" variant="danger">
            Explore Latest News
          </Button>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default Career;
