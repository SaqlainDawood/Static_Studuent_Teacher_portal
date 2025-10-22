import React, { useState } from "react";
import {
  MDBContainer,
  MDBCol,
  MDBRow,
  MDBBtn,
  MDBInput,
  MDBCheckbox
} from "mdb-react-ui-kit";
import logo from "../../../public/Signup-Page/login-side1.jpg";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";

export default function LoginPage({ setIsAuth }) {
  const navigate = useNavigate();
  const [login, setLogin] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLogin({ ...login, [name]: value });
  };

  // Demo student data for static login
  const demoStudents = [
    {
      email: "student@demo.com",
      password: "password123",
      name: "John Doe",
      id: "STU001",
      program: "BS Computer Science"
    },
    {
      email: "demo@university.edu",
      password: "demo123",
      name: "Jane Smith",
      id: "STU002",
      program: "BS Electrical Engineering"
    }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!login.email || !login.password) {
      toast.error("Please enter both email and password");
      return;
    }

    setLoading(true);

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Find student in demo data
      const student = demoStudents.find(
        stu => stu.email === login.email && stu.password === login.password
      );

      if (student) {
        // Login successful
        toast.success(`Welcome back, ${student.name}!`);
        
        // Store demo data in localStorage
        localStorage.setItem("studentToken", "demo-token-" + Date.now());
        localStorage.setItem("studentData", JSON.stringify({
          id: student.id,
          name: student.name,
          email: student.email,
          program: student.program,
          isDemo: true
        }));
        
        setIsAuth(true);
        
        // Navigate to dashboard after delay
        setTimeout(() => {
          navigate('/std/dashboard');
        }, 2000);
      } else {
        // Login failed
        toast.error("Invalid email or password. Try: student@demo.com / password123");
      }
    } catch (error) {
      toast.error("Login failed. Please try again.");
      console.error("Login error:", error);
    } finally {
      setLoading(false);
    }
  };

  // Quick login for demo purposes (optional)
  const handleQuickLogin = (demoEmail, demoPassword) => {
    setLogin({
      email: demoEmail,
      password: demoPassword
    });
    toast.info("Demo credentials filled! Click Login to continue.");
  };

  return (
    <MDBContainer fluid className="p-3 my-5 h-custom">
      <form onSubmit={handleSubmit}>
        <MDBRow>
          {/* Left Side - Image */}
          <MDBCol md="6" className="d-flex align-items-center justify-content-center">
            <img src={logo} className="img-fluid" alt="Student Login" />
          </MDBCol>

          {/* Right Side - Form */}
          <MDBCol md="6">
            <div className="d-flex flex-row align-items-center justify-content-center">
              <p className="lead fw-normal fs-1 mb-3">Student Sign In</p>
            </div>

            {/* Demo Credentials Info */}
            <div className="alert alert-info mb-4">
              <strong>Demo Login:</strong>
              <br />
              <small>
                Email: <strong>student@demo.com</strong> | Password: <strong>password123</strong>
              </small>
              <div className="mt-2">
                <MDBBtn 
                  size="sm" 
                  color="outline-primary" 
                  className="me-2"
                  onClick={() => handleQuickLogin("student@demo.com", "password123")}
                >
                  Fill Demo 1
                </MDBBtn>
                <MDBBtn 
                  size="sm" 
                  color="outline-secondary"
                  onClick={() => handleQuickLogin("demo@university.edu", "demo123")}
                >
                  Fill Demo 2
                </MDBBtn>
              </div>
            </div>

            {/* Email Input */}
            <label className="form-label">Student Email</label>
            <MDBInput
              wrapperClass="mb-4"
              name="email"
              type="email"
              value={login.email}
              onChange={handleChange}
              size="lg"
              placeholder="Enter your email"
              required
            />

            {/* Password Input */}
            <label className="form-label">Student Password</label>
            <MDBInput
              wrapperClass="mb-4"
              name="password"
              value={login.password}
              onChange={handleChange}
              type="password"
              size="lg"
              placeholder="Enter your password"
              required
            />

            {/* Remember Me & Forgot Password */}
            <div className="d-flex justify-content-between mb-4">
              <MDBCheckbox
                name="flexCheck"
                id="flexCheckDefault"
                label="Remember me"
              />
              <a href="#!" className="text-muted">
                Forgot password?
              </a>
            </div>

            {/* Login Button */}
            <div className="text-center text-md-start mt-4 pt-2">
              <MDBBtn 
                type="submit" 
                className="mb-0 px-5" 
                size="lg"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" />
                    Logging in...
                  </>
                ) : (
                  "Login"
                )}
              </MDBBtn>

              {/* Registration Link */}
              <p className="small fw-bold mt-3 pt-1 mb-2">
                Don't have an account?{" "}
                <Link to="/student/register" className="link-primary text-decoration-none">
                  Register here
                </Link>
              </p>

              {/* Demo Notice */}
              <div className="mt-3">
                <small className="text-muted">
                  This is a demo application. No real data is stored or transmitted.
                </small>
              </div>
            </div>
          </MDBCol>
        </MDBRow>
      </form>
    </MDBContainer>
  );
}