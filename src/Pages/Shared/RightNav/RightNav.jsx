import React, { useContext, useState } from "react";
import { Button, ListGroup } from "react-bootstrap";
import { FaGithub, FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import QZone from "../QZone/QZone";
import bg from "../../../assets/bg.png";
import { AuthContext } from "../../../AuthProviders/AuthProviders";

const RightNav = () => {
  const { user, signInWithGoogle, signInWithGithub } = useContext(AuthContext);
  const [authError, setAuthError] = useState("");

  const handleSocialLogin = (providerFn) => {
    setAuthError("");
    providerFn().catch((err) => {
      setAuthError(
        err?.code === "auth/popup-closed-by-user"
          ? "Sign-in popup was closed before completing."
          : err?.code === "auth/operation-not-allowed"
          ? "This sign-in provider is not enabled in Firebase Console yet."
          : err?.message || "Social sign-in failed. Please try again."
      );
    });
  };

  return (
    <div>
      {!user && (
        <div>
          <h4 className="mt-4">Login With</h4>
          <Button
            variant="outline-primary"
            className="w-100 my-2 d-flex align-items-center justify-content-center gap-2"
            onClick={() => handleSocialLogin(signInWithGoogle)}
          >
            <FcGoogle /> Login with Google
          </Button>
          <Button
            variant="outline-secondary"
            className="w-100 d-flex align-items-center justify-content-center gap-2"
            onClick={() => handleSocialLogin(signInWithGithub)}
          >
            <FaGithub /> Login with GitHub
          </Button>
          {authError && (
            <p className="text-danger small mt-2 mb-0">{authError}</p>
          )}
        </div>
      )}

      <div>
        <h4 className="mt-4">Find Us On</h4>
        <ListGroup>
          <ListGroup.Item
            action
            as="a"
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="d-flex align-items-center gap-2"
          >
            <FaFacebook /> Facebook
          </ListGroup.Item>
          <ListGroup.Item
            action
            as="a"
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="d-flex align-items-center gap-2"
          >
            <FaTwitter /> Twitter
          </ListGroup.Item>
          <ListGroup.Item
            action
            as="a"
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="d-flex align-items-center gap-2"
          >
            <FaInstagram /> Instagram
          </ListGroup.Item>
        </ListGroup>
      </div>

      <QZone></QZone>

      <div className="mt-4 text-center">
        <img src={bg} alt="Create an Amazing Newspaper" className="img-fluid rounded" />
      </div>
    </div>
  );
};

export default RightNav;
