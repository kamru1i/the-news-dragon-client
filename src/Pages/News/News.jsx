import React from "react";
import { Button, Card } from "react-bootstrap";
import { FaArrowLeft } from "react-icons/fa";
import { Link, useLoaderData } from "react-router-dom";
import EditorsInsight from "./EditorsInsight/EditorsInsight";

const News = () => {
  const news = useLoaderData();

  if (!news || !news._id) {
    return (
      <Card className="p-4 text-center">
        <Card.Body>
          <Card.Title>News article not found</Card.Title>
          <Card.Text>
            The article you requested could not be found or is unavailable.
          </Card.Text>
          <Button as={Link} to="/category/0" variant="danger">
            <FaArrowLeft className="me-2" />
            Back to all news
          </Button>
        </Card.Body>
      </Card>
    );
  }

  const { title, details, image_url, category_id } = news;

  return (
    <div>
      <Card>
        <Card.Img variant="top" src={image_url} />
        <Card.Body>
          <Card.Title>{title}</Card.Title>
          <Card.Text>{details}</Card.Text>
          <Button as={Link} to={`/category/${category_id}`} variant="danger">
            <FaArrowLeft className="me-2" />
            All news in this category
          </Button>
        </Card.Body>
      </Card>

      <EditorsInsight></EditorsInsight>
    </div>
  );
};

export default News;
