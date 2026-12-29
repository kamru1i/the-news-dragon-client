import React from "react";
import { Container, Spinner } from "react-bootstrap";

const PageLoader = () => (
  <Container className="py-5 text-center">
    <Spinner animation="border" variant="danger" role="status">
      <span className="visually-hidden">Loading...</span>
    </Spinner>
  </Container>
);

export default PageLoader;
