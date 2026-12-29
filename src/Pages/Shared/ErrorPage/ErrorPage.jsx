import React from "react";
import { Button, Card, Container } from "react-bootstrap";
import { Link, useRouteError } from "react-router-dom";

const ErrorPage = () => {
  const error = useRouteError();
  const message =
    error?.statusText ||
    error?.message ||
    "Something went wrong while loading this page.";

  return (
    <Container className="py-5" style={{ maxWidth: "540px" }}>
      <Card className="text-center p-4 shadow-sm">
        <Card.Body>
          <Card.Title as="h3" className="mb-3">
            Oops! Unable to load page
          </Card.Title>
          <Card.Text className="text-muted mb-4">{message}</Card.Text>
          <Button as={Link} to="/category/0" variant="danger">
            Back to Home
          </Button>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default ErrorPage;
