import React from "react";
import { Card, Col, Row } from "react-bootstrap";
import first from "../../../assets/1.png";
import second from "../../../assets/2.png";
import third from "../../../assets/3.png";
import { FaRegCalendar } from "react-icons/fa";

const INSIGHTS = [
  {
    id: 1,
    image: first,
    title: "Global Clean Energy Investments Reach Record Highs This Quarter",
    date: "May 14, 2026",
  },
  {
    id: 2,
    image: second,
    title: "How Independent Newsrooms Are Adapting to Digital-First Readers",
    date: "Jun 02, 2026",
  },
  {
    id: 3,
    image: third,
    title: "Regional Sports Championships Draw Unprecedented Streaming Audiences",
    date: "Jun 19, 2026",
  },
];

const EditorsInsight = () => {
  return (
    <div className="mt-4">
      <h2 className="mb-4">Editors Insight</h2>
      <Row xs={1} md={2} lg={3} className="g-4">
        {INSIGHTS.map((item) => (
          <Col key={item.id}>
            <Card className="border-0 h-100 bg-transparent">
              <Card.Img variant="top" src={item.image} alt={item.title} />
              <Card.Body className="p-0 mt-3">
                <Card.Title>{item.title}</Card.Title>
                <Card.Footer className="text-muted bg-transparent d-inline-flex align-items-center gap-2 border-0 p-0">
                  <FaRegCalendar />
                  <span>{item.date}</span>
                </Card.Footer>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default EditorsInsight;
