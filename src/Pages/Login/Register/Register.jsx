import React, { useContext, useState } from "react";
import { Button, Card, Container, Form } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../../AuthProviders/AuthProviders";

const isValidHttpUrl = (value) => {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
};

const Register = () => {
  const { createUser, updateUserProfile } = useContext(AuthContext);
  const [accepted, setAccepted] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (event) => {
    event.preventDefault();
    setError("");
    const form = event.target;

    const name = form.name.value.trim();
    const photo = form.photo.value.trim();
    const email = form.email.value.trim();
    const password = form.password.value;

    if (photo && !isValidHttpUrl(photo)) {
      setError("Photo URL must be a valid http:// or https:// address.");
      return;
    }

    try {
      await createUser(email, password);
      await updateUserProfile(name, photo);
      navigate("/", { replace: true });
    } catch (err) {
      setError(err?.message || "Registration failed. Please try again.");
    }
  };

  const handleTerms = (event) => {
    setAccepted(event.target.checked);
  };

  return (
    <Container className="mx-auto my-4" style={{ maxWidth: "440px" }}>
      <Card className="p-4 shadow-sm bg-body-tertiary border">
        <h3 className="mb-3">Please Register</h3>
        <Form onSubmit={handleRegister}>
          <Form.Group className="mb-3" controlId="formBasicName">
            <Form.Label>Name</Form.Label>
            <Form.Control
              type="text"
              name="name"
              required
              placeholder="Your name"
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="formBasicPhoto">
            <Form.Label>Photo URL</Form.Label>
            <Form.Control
              type="url"
              name="photo"
              placeholder="https://example.com/photo.jpg"
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="formBasicEmail">
            <Form.Label>Email address</Form.Label>
            <Form.Control
              type="email"
              name="email"
              required
              placeholder="Enter email"
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formBasicPassword">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              name="password"
              required
              minLength={6}
              placeholder="Password"
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="formBasicCheckbox">
            <Form.Check
              checked={accepted}
              onChange={handleTerms}
              type="checkbox"
              name="accept"
              label={
                <>
                  Accept <Link to="/terms">terms & conditions</Link>
                </>
              }
            />
          </Form.Group>
          {error && (
            <Form.Text className="text-danger d-block mb-2">{error}</Form.Text>
          )}
          <Button
            variant="primary"
            disabled={!accepted}
            type="submit"
            className="w-100"
          >
            Register
          </Button>
        </Form>

        <div className="text-center small mt-3">
          Already have an account?{" "}
          <Link to="/login" className="text-danger fw-medium">
            Login
          </Link>
        </div>
      </Card>
    </Container>
  );
};

export default Register;
