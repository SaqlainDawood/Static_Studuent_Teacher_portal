import { useEffect, useState } from "react";
import {
  MDBNavbar,
  MDBNavbarBrand,
  MDBDropdown,
  MDBDropdownToggle,
  MDBDropdownMenu,
  MDBDropdownItem,
  MDBContainer,
  MDBRow,
  MDBCol,
  MDBCard,
  MDBCardBody,
  MDBBtn,
  MDBCardHeader,
  MDBTable,
  MDBTableBody,
  MDBTableHead
} from "mdb-react-ui-kit";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const StudentProfile = () => {
  const [student, setStudent] = useState(null);
  const navigate = useNavigate();

  // Demo student data
  const demoStudentData = {
    id: "STU001",
    firstName: "John",
    lastName: "Doe",
    email: "student@demo.com",
    phoneNo: "03001234567",
    presentAddress: "123 Main Street, Lahore, Punjab",
    permanentAddress: "123 Main Street, Lahore, Punjab",
    cnic: "1234512345671",
    religion: "Islam",
    DOB: "2000-05-15",
    gender: "Male",
    province: "Punjab",
    bloodGroup: "O+",
    domicile: "Punjab",
    maritalStatus: "Single",
    nationality: "Pakistani",
    profileImage: {
      url: "https://via.placeholder.com/150/007bff/ffffff?text=JD"
    },
    family: {
      fatherName: "Michael Doe",
      motherName: "Sarah Doe",
      fatherCnic: "1234512345672",
      fatherMobile: "03001234568"
    },
    academic: {
      educationList: [
        {
          degreeLevel: "Matric",
          qualification: "Science",
          boardUni: "BISE Lahore",
          totalMarks: 1100,
          obtainMarks: 950,
          percentage: "86.36",
          passingYear: "2018",
          rollNo: "123456",
          markSheet: {
            url: "https://via.placeholder.com/200/28a745/ffffff?text=Matric"
          }
        },
        {
          degreeLevel: "Inter-Part-2",
          qualification: "Pre-Engineering",
          boardUni: "BISE Lahore",
          totalMarks: 1100,
          obtainMarks: 890,
          percentage: "80.91",
          passingYear: "2020",
          rollNo: "654321",
          markSheet: {
            url: "https://via.placeholder.com/200/17a2b8/ffffff?text=Inter"
          }
        }
      ]
    },
    enrollment: {
      program: "BS",
      department: "Computer Science",
      session: "Fall-2025",
      semester: "1st Semester",
      shift: "Morning",
      campus: "Main Campus",
      appliedOn: "2024-01-15"
    },
    status: "approved"
  };

  useEffect(() => {
    const loadProfile = () => {
      try {
        // Check if user is logged in (demo mode)
        const studentData = localStorage.getItem("studentData");
        
        if (studentData) {
          // Use stored demo data
          const parsedData = JSON.parse(studentData);
          setStudent(parsedData);
        } else {
          // Use default demo data
          setStudent(demoStudentData);
          toast.info("Welcome to demo mode! Using sample student data.");
        }
      } catch (error) {
        console.error("Error loading profile:", error);
        // Fallback to demo data
        setStudent(demoStudentData);
        toast.info("Using demo student profile data.");
      }
    };

    // Simulate loading delay
    setTimeout(loadProfile, 1000);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("studentToken");
    localStorage.removeItem("studentData");
    toast.info("Logged out successfully!");
    navigate("/student/login");
  };

  const handleRefreshData = () => {
    // Refresh with demo data
    setStudent(demoStudentData);
    toast.info("Profile data refreshed with demo content!");
  };

  if (!student) {
    return (
      <MDBContainer className="py-5 text-center">
        <div className="d-flex justify-content-center align-items-center" style={{ height: "50vh" }}>
          <div>
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <h4 className="mt-3">Loading student profile...</h4>
            <p className="text-muted">Demo mode: Loading sample data</p>
          </div>
        </div>
      </MDBContainer>
    );
  }

  return (
    <>
      {/* Navigation Bar */}
      <MDBNavbar light bgColor='light'>
        <MDBContainer fluid className="d-flex justify-content-between align-items-center">
          {/* Left Side - Brand */}
          <MDBNavbarBrand>
            Welcome {student.firstName} {student.lastName}
            <small className="text-muted ms-2">(Demo Mode)</small>
          </MDBNavbarBrand>

          {/* Right Side - Actions */}
          <div className="d-flex align-items-center">
            <MDBBtn color="info" size="sm" className="me-2" onClick={handleRefreshData}>
              Refresh Data
            </MDBBtn>
            
            <MDBDropdown>
              <MDBDropdownToggle
                tag="a"
                className="hidden-arrow d-flex align-items-center"
                role="button"
              >
                {student.profileImage?.url ? (
                  <img
                    src={student.profileImage.url}
                    alt="profile"
                    className="rounded-circle"
                    style={{ width: "50px", height: "50px", objectFit: "cover" }}
                  />
                ) : (
                  <div className="border rounded p-4">No Profile Image</div>
                )}
              </MDBDropdownToggle>

              <MDBDropdownMenu>
                <MDBDropdownItem link className="text-muted">
                  <strong>Demo Account</strong>
                </MDBDropdownItem>
                <MDBDropdownItem divider />
                <MDBDropdownItem link>
                  <small>ID: {student.id}</small>
                </MDBDropdownItem>
                <MDBDropdownItem link>
                  <small>{student.email}</small>
                </MDBDropdownItem>
                <MDBDropdownItem divider />
                <MDBDropdownItem link onClick={handleLogout}>
                  Logout
                </MDBDropdownItem>
              </MDBDropdownMenu>
            </MDBDropdown>
          </div>
        </MDBContainer>
      </MDBNavbar>

      {/* Main Content */}
      <MDBContainer className="my-5">
        {/* Demo Notice */}
        <div className="alert alert-warning mb-4">
          <strong>Demo Mode:</strong> This is static demonstration data. No real backend is connected.
        </div>

        <MDBRow>
          {/* Personal Information */}
          <MDBCard className="mb-4 shadow-3">
            <MDBCardHeader style={{ backgroundColor: "#0d6efd", color: "white" }}>
              Personal Information
            </MDBCardHeader>
            <MDBCardBody>
              <div className="table-responsive">
                <MDBTable bordered hover className="align-middle custom-table">
                  <MDBTableBody>
                    <tr>
                      <th>First Name</th>
                      <td>{student.firstName}</td>
                      <th>Phone No</th>
                      <td>{student.phoneNo}</td>
                    </tr>
                    <tr>
                      <th>Last Name</th>
                      <td>{student.lastName}</td>
                      <th>Email</th>
                      <td className="text-success fw-bold">{student.email}</td>
                    </tr>
                    <tr>
                      <th>Present Address</th>
                      <td colSpan={3}>{student.presentAddress}</td>
                    </tr>
                    <tr>
                      <th>Permanent Address</th>
                      <td colSpan={3}>{student.permanentAddress}</td>
                    </tr>
                    <tr>
                      <th>CNIC</th>
                      <td className="text-success fw-bold">{student.cnic}</td>
                      <th>Religion</th>
                      <td>{student.religion}</td>
                    </tr>
                    <tr>
                      <th>DOB</th>
                      <td>{student.DOB}</td>
                      <th>Gender</th>
                      <td className="text-success fw-bold">{student.gender}</td>
                    </tr>
                    <tr>
                      <th>Province</th>
                      <td className="text-success fw-bold">{student.province}</td>
                      <th>Blood Group</th>
                      <td>{student.bloodGroup}</td>
                    </tr>
                    <tr>
                      <th>Domicile</th>
                      <td className="text-success fw-bold">{student.domicile}</td>
                      <th>Marital Status</th>
                      <td>{student.maritalStatus}</td>
                    </tr>
                    <tr>
                      <th>Nationality</th>
                      <td>{student.nationality}</td>
                      <th>Student ID</th>
                      <td className="text-primary fw-bold">{student.id}</td>
                    </tr>
                  </MDBTableBody>
                </MDBTable>
              </div>
            </MDBCardBody>
          </MDBCard>

          {/* Family Information */}
          <MDBCard className="mb-4 shadow-3">
            <MDBCardHeader style={{ backgroundColor: "#0d6efd", color: "white" }} className="fw-bold">
              Family Details
            </MDBCardHeader>
            <MDBCardBody>
              <MDBTable align='middle' bordered responsive hover>
                <MDBTableHead>
                  <tr className='table-secondary'>
                    <th scope='col'>Father Name</th>
                    <th scope='col'>Mother Name</th>
                    <th scope='col'>Father CNIC</th>
                    <th scope='col'>Father Mobile</th>
                  </tr>
                </MDBTableHead>
                <MDBTableBody>
                  <tr>
                    <td>{student.family?.fatherName || "-"}</td>
                    <td>{student.family?.motherName || "-"}</td>
                    <td className="text-success fw-bold">{student.family?.fatherCnic || "-"}</td>
                    <td>{student.family?.fatherMobile || "-"}</td>
                  </tr>
                </MDBTableBody>
              </MDBTable>
            </MDBCardBody>
          </MDBCard>

          <MDBCol>
            {/* Academic Information */}
            <MDBCard className="mb-4 shadow-3 shadow-4">
              <MDBCardHeader className="fw-bold"
                style={{ backgroundColor: "#0d6efd", color: "white" }}
              >
                Academic Information
              </MDBCardHeader>
              <MDBCardBody>
                {student.academic?.educationList?.length ? (
                  <MDBTable striped bordered responsive hover>
                    <MDBTableHead className="table-secondary">
                      <tr>
                        <th style={{ whiteSpace: "nowrap" }}>Sr</th>
                        <th style={{ whiteSpace: "nowrap" }}>Degree</th>
                        <th style={{ whiteSpace: "nowrap" }}>Qualification</th>
                        <th style={{ whiteSpace: "nowrap" }}>Board/University</th>
                        <th style={{ whiteSpace: "nowrap" }}>Total Marks</th>
                        <th style={{ whiteSpace: "nowrap" }}>Obtained Marks</th>
                        <th style={{ whiteSpace: "nowrap" }}>Percentage</th>
                        <th style={{ whiteSpace: "nowrap" }}>Passing Year</th>
                        <th style={{ whiteSpace: "nowrap" }}>Roll No.</th>
                        <th style={{ whiteSpace: "nowrap" }}>Mark Sheet</th>
                      </tr>
                    </MDBTableHead>
                    <MDBTableBody>
                      {student.academic.educationList.map((e, idx) => (
                        <tr key={idx}>
                          <td>{idx + 1}</td>
                          <td>{e.degreeLevel}</td>
                          <td>{e.qualification}</td>
                          <td>{e.boardUni}</td>
                          <td className="text-info fw-bold">{e.totalMarks}</td>
                          <td className="text-danger fw-bold">{e.obtainMarks}</td>
                          <td className="text-success fw-bold">{e.percentage}%</td>
                          <td>{e.passingYear}</td>
                          <td className="text-success">{e.rollNo}</td>
                          <td>
                            {e.markSheet?.url ? (
                              <a
                                href={e.markSheet.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-sm btn-primary"
                              >
                                View
                              </a>
                            ) : (
                              "Not Uploaded"
                            )}
                          </td>
                        </tr>
                      ))}
                    </MDBTableBody>
                  </MDBTable>
                ) : (
                  <p className="text-muted">No academic data available</p>
                )}
              </MDBCardBody>
            </MDBCard>

            {/* Enrollment Information */}
            <MDBCard className="shadow-3">
              <MDBCardHeader className="fw-bold"
                style={{ backgroundColor: "#0d6efd", color: "white" }}>
                Enrollment Information
              </MDBCardHeader>
              <MDBCardBody>
                <MDBTable striped bordered responsive hover>
                  <MDBTableBody>
                    <tr>
                      <th>Program</th>
                      <td className="text-success fw-bold">{student.enrollment?.program || "-"}</td>
                      <th>Session</th>
                      <td>{student.enrollment?.session || "-"}</td>
                      <th>Semester</th>
                      <td className="text-success fw-bold">{student.enrollment?.semester}</td>
                    </tr>
                    <tr>
                      <th>Department</th>
                      <td className="text-success fw-bold">{student.enrollment?.department || "-"}</td>
                      <th>Shift</th>
                      <td className="text-success fw-bold">{student.enrollment?.shift}</td>
                      <th>Campus</th>
                      <td>{student.enrollment?.campus || "-"}</td>
                    </tr>
                    <tr>
                      <th>Status</th>
                      <td colSpan={2}>
                        {student.status === "pending" && (
                          <span className="badge bg-warning text-dark">Pending</span>
                        )}
                        {student.status === "approved" && (
                          <span className="badge bg-success">Approved</span>
                        )}
                        {student.status === "rejected" && (
                          <span className="badge bg-danger">Rejected</span>
                        )}
                      </td>
                      <th>Applied On</th>
                      <td>{student.enrollment?.appliedOn || "-"}</td>
                    </tr>
                  </MDBTableBody>
                </MDBTable>
              </MDBCardBody>
            </MDBCard>
          </MDBCol>
        </MDBRow>

        {/* Demo Controls */}
        {/* <div className="text-center mt-4 p-3 border rounded bg-light">
          <h6>Demo Controls</h6>
          <MDBBtn color="outline-primary" size="sm" className="me-2" onClick={handleRefreshData}>
            Reload Demo Data
          </MDBBtn>
          <MDBBtn color="outline-info" size="sm" className="me-2" 
            onClick={() => console.log("Student Data:", student)}>
            View Data in Console
          </MDBBtn>
          <MDBBtn color="outline-danger" size="sm" onClick={handleLogout}>
            Logout
          </MDBBtn>
        </div> */}
      </MDBContainer>
    </>
  );
}

export default StudentProfile;