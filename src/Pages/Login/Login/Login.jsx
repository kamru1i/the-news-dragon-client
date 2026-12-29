import React, { useContext, useState } from "react";
import { Button, Card, Container, Form } from "react-bootstrap";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "../../../AuthProviders/AuthProviders";

const Login = () => {
  const { signIn, signInAsDemo, setUser } = useContext(AuthContext);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  const rawFrom = location.state?.from?.pathname;
  const redirectTo =
    typeof rawFrom === "string" &&
    rawFrom.startsWith("/") &&
    !rawFrom.startsWith("//")
      ? rawFrom
      : "/";

  const handleLogin = (event) => {
    event.preventDefault();
    setError("");
    const form = event.target;

    const email = form.email.value.trim();
    const password = form.password.value;

    signIn(email, password)
      .then((result) => {
        const loggedUser = result.user;
        setUser(loggedUser);
        navigate(redirectTo, { replace: true });
      })
      .catch((err) => {
        setError(
          err?.message || "Login failed. Please check your email and password."
        );
      });
  };

  const handleDemoLogin = () => {
    setError("");
    signInAsDemo().then(() => {
      navigate(redirectTo, { replace: true });
    });
  };

  return (
    <Container className="mx-auto my-4" style={{ maxWidth: "440px" }}>
      <Card className="p-4 shadow-sm bg-body-tertiary border">
        <h3 className="mb-3">Please Login</h3>
        <Form onSubmit={handleLogin}>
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
              placeholder="Password"
            />
          </Form.Group>

          <Button variant="primary" type="submit" className="w-100">
            Login
          </Button>
          {error && (
            <Form.Text className="text-danger d-block mt-2">{error}</Form.Text>
          )}
        </Form>

        <hr className="my-3" />

        <Button
          variant="outline-danger"
          className="w-100"
          onClick={handleDemoLogin}
        >
          Try Demo Reader Account (1-Click)
        </Button>
        <p className="text-secondary small text-center mt-2 mb-3">
          Instant preview access for reading full articles — no registration
          required.
        </p>

        <div className="text-center small">
          Don't have an account?{" "}
          <Link to="/register" className="text-danger fw-medium">
            Register
          </Link>
        </div>
      </Card>
    </Container>
  );
};

export default Login;
