import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import logo from "../../../assets/logo.png";
import moment from "moment";
import { Button, Container } from "react-bootstrap";
import MarqueeModule from "react-fast-marquee";
import { fetchTrendingNews } from "../../../config/api";

const Marquee = MarqueeModule?.default || MarqueeModule;

const Header = () => {
  const [headlines, setHeadlines] = useState([]);

  useEffect(() => {
    let active = true;
    fetchTrendingNews(6)
      .then((data) => {
        if (active && Array.isArray(data)) {
          setHeadlines(data);
        }
      })
      .catch(() => {
        if (active) {
          setHeadlines([]);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <Container className="mt-4">
      <div className="text-center">
        <Link to="/category/0" className="d-inline-block">
          <img
            src={logo}
            alt="The News Dragon"
            className="img-fluid rounded px-2 py-1"
            style={{ backgroundColor: "#ffffff" }}
          />
        </Link>
        <p className="text-secondary mt-2 mb-1">
          <small>Journalism Without Fear or Favour</small>
        </p>
        <p className="mb-3">{moment().format("dddd, MMMM DD, YYYY")}</p>
      </div>
      <div className="d-flex align-items-center gap-2 bg-body-tertiary border p-2 rounded">
        <Button
          as={Link}
          to="/category/1"
          variant="danger"
          className="text-nowrap fw-semibold"
        >
          Latest
        </Button>
        <Marquee className="text-danger" pauseOnHover={true} speed={50}>
          {headlines.length > 0 ? (
            headlines.map((item, idx) => (
              <React.Fragment key={item._id}>
                <Link
                  to={`/news/${item._id}`}
                  className="ticker-link text-danger text-decoration-none fw-medium mx-2"
                >
                  {item.title}
                </Link>
                {idx < headlines.length - 1 && (
                  <span className="text-secondary mx-2" aria-hidden="true">
                    •
                  </span>
                )}
              </React.Fragment>
            ))
          ) : (
            <span className="fw-medium mx-2">
              Explore Breaking, International, Sports, Culture, and Arts stories
              live on The News Dragon.
            </span>
          )}
        </Marquee>
      </div>
    </Container>
  );
};

export default Header;
