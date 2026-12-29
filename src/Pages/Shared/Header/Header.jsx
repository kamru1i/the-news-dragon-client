import React from "react";
import logo from "../../../assets/logo.png";
import moment from "moment";
import { Button, Container } from "react-bootstrap";
import MarqueeModule from "react-fast-marquee";

const Marquee = MarqueeModule?.default || MarqueeModule;

const Header = () => {
  return (
    <Container className="mt-4">
      <div className="text-center">
        <img src={logo} alt="The News Dragon" />
        <p className="text-secondary">
          <small>Journalism Without Fear or Favour</small>
        </p>
        <p>{moment().format("dddd, MMMM DD, YYYY")}</p>
      </div>
      <div className="d-flex align-items-center gap-2 bg-light p-2 rounded">
        <Button variant="danger" className="text-nowrap">
          Latest
        </Button>
        <Marquee className="text-danger fw-medium" pauseOnHover={true} speed={50}>
          Breaking: Biden Pledges Nearly $3 Billion To Ukraine In Largest U.S.
          Military Aid Package Yet &nbsp;&nbsp;•&nbsp;&nbsp; Explore Breaking,
          International, Sports, Culture, and Arts stories live on The News
          Dragon.
        </Marquee>
      </div>
    </Container>
  );
};

export default Header;
