import React, { useState } from 'react';
import {
    MDBCol,MDBRow, MDBInputGroup, MDBTable, MDBModal, MDBBtn, MDBIcon, MDBTableHead, MDBTableBody,
    MDBInput, MDBModalDialog, MDBModalContent, MDBModalHeader, MDBModalTitle,
    MDBModalBody, MDBModalFooter
} from 'mdb-react-ui-kit';
import { toast } from 'react-toastify';

const Step3 = ({ onSubmit, onBack }) => {
    const [educationList, setEducationList] = useState([]);
    const [basicModal, setBasicModal] = useState(false);
    const [educationData, setEducationData] = useState({
        degreeLevel: "",
        qualification: "",
        totalMarks: "",
        obtainMarks: "",
        percentage: "",
        passingYear: "",
        rollNo: "",
        boardUni: "",
    });

    const toggleOpen = () => setBasicModal(!basicModal);

    const validateEducation = () => {
        if (!educationData.degreeLevel || !educationData.qualification || 
            !educationData.totalMarks || !educationData.obtainMarks || 
            !educationData.passingYear || !educationData.rollNo || 
            !educationData.boardUni) {
            toast.error("Please fill all education fields");
            return false;
        }

        if (educationData.obtainMarks > educationData.totalMarks) {
            toast.error("Obtained marks cannot be greater than total marks");
            return false;
        }

        return true;
    }

    const handleSave = () => {
        if (!validateEducation()) {
            return;
        }

        const newEducation = {
            ...educationData,
            totalMarks: Number(educationData.totalMarks),
            obtainMarks: Number(educationData.obtainMarks),
            percentage: educationData.percentage,
        };

        setEducationList((prev) => [...prev, newEducation]);
        setEducationData({
            degreeLevel: "",
            qualification: "",
            totalMarks: "",
            obtainMarks: "",
            percentage: "",
            passingYear: "",
            rollNo: "",
            boardUni: "",
        });
        setBasicModal(false);
        toast.success("Education record added successfully!");
    };

    const handleEduChange = (e) => {
        const { name, value } = e.target;
        setEducationData((prev) => {
            let updated = { ...prev, [name]: value };

            if (name === "obtainMarks" || name === "totalMarks") {
                const total = name === "totalMarks" ? value : prev.totalMarks;
                const obtained = name === "obtainMarks" ? value : prev.obtainMarks;

                if (total && obtained) {
                    const percentage = ((obtained / total) * 100).toFixed(2);
                    updated.percentage = percentage;
                }
            }
            return updated;
        });
    };

    const submit = (e) => {
        e.preventDefault();
        if (educationList.length === 0) {
            toast.error("Please add at least one education record");
            return;
        }
        onSubmit(educationList);
        toast.success("Academic details saved! Moving to next step...");
    };

    return (
        <form onSubmit={submit}>
            <h4 className="mb-3 text-primary">Academic Details</h4>
            
            <div style={{ overflowX: 'auto' }}>
                <MDBTable align="middle" responsive>
                    <MDBTableHead>
                        <tr className="table-dark">
                            <th scope='col' style={{ whiteSpace: 'nowrap' }}>Add Education Details</th>
                            <th style={{ whiteSpace: "nowrap" }}>
                                <MDBBtn type="button" size="sm" onClick={toggleOpen}>
                                    Add Education
                                </MDBBtn>
                            </th>
                        </tr>
                    </MDBTableHead>
                    <MDBTableBody>
                        <tr className='table-primary'>
                            <td scope='row' style={{ whiteSpace: 'nowrap' }}>
                                Applicants must add their Matric marks, Inter Part 1 marks, and Inter Part 2 marks.
                            </td>
                            <td></td>
                        </tr>
                    </MDBTableBody>
                </MDBTable>
            </div>

            {/* Education List Table */}
            {educationList.length > 0 && (
                <div style={{ overflowX: "auto" }} className="mt-4">
                    <MDBTable align='middle' responsive striped>
                        <MDBTableHead className="table-secondary">
                            <tr>
                                <th scope='col'>#</th>
                                <th scope='col'>Degree Level</th>
                                <th scope='col'>Qualification</th>
                                <th scope='col'>Total Marks</th>
                                <th scope='col'>Obtained Marks</th>
                                <th scope="col">Percentage %</th>
                                <th scope="col">Passing Year</th>
                                <th scope='col'>Roll No</th>
                                <th scope='col'>Board/University</th>
                            </tr>
                        </MDBTableHead>
                        <MDBTableBody>
                            {educationList.map((edu, index) => (
                                <tr key={index}>
                                    <td>{index + 1}</td>
                                    <td>{edu.degreeLevel}</td>
                                    <td>{edu.qualification}</td>
                                    <td>{edu.totalMarks}</td>
                                    <td>{edu.obtainMarks}</td>
                                    <td>{edu.percentage}%</td>
                                    <td>{edu.passingYear}</td>
                                    <td>{edu.rollNo}</td>
                                    <td>{edu.boardUni}</td>
                                </tr>
                            ))}
                        </MDBTableBody>
                    </MDBTable>
                </div>
            )}

            {/* Modal for Adding Education */}
            <MDBModal open={basicModal} onClose={() => setBasicModal(false)} tabIndex="-1">
                <MDBModalDialog size="lg">
                    <MDBModalContent>
                        <MDBModalHeader>
                            <MDBModalTitle>Add Education Details</MDBModalTitle>
                            <MDBBtn className="btn-close" color="none" onClick={toggleOpen}></MDBBtn>
                        </MDBModalHeader>
                        
                        <MDBModalBody>
                            <MDBRow className="g-3">
                                <MDBCol md="6">
                                    <label className="form-label">Degree Level *</label>
                                    <MDBInputGroup>
                                        <span className="input-group-text">
                                            <MDBIcon fas icon="graduation-cap" />
                                        </span>
                                        <select 
                                            className="form-select"
                                            name="degreeLevel"
                                            value={educationData.degreeLevel}
                                            onChange={handleEduChange}
                                            required
                                        >
                                            <option value="">Select Degree Level</option>
                                            <option value="Matric">Matriculation</option>
                                            <option value="Inter-Part-1">Intermediate Part I</option>
                                            <option value="Inter-Part-2">Intermediate Part II</option>
                                            <option value="ADP/ADS">ADS / ADP</option>
                                            <option value="BS">BS</option>
                                            <option value="MS">MS</option>
                                            <option value="MPHILL">MPhil</option>
                                            <option value="PHD">PhD</option>
                                        </select>
                                    </MDBInputGroup>
                                </MDBCol>

                                <MDBCol md="6">
                                    <label className="form-label">Qualification *</label>
                                    <MDBInputGroup>
                                        <span className="input-group-text">
                                            <MDBIcon fas icon="book" />
                                        </span>
                                        <select 
                                            className="form-select"
                                            name="qualification"
                                            value={educationData.qualification}
                                            onChange={handleEduChange}
                                            required
                                        >
                                            <option value="">Select Qualification</option>
                                            <option value="Science">Science</option>
                                            <option value="Arts">Arts</option>
                                            <option value="Commerce">Commerce</option>
                                            <option value="Computer Science">Computer Science</option>
                                        </select>
                                    </MDBInputGroup>
                                </MDBCol>

                                <MDBCol md="6">
                                    <label className="form-label">Total Marks *</label>
                                    <MDBInput 
                                        type="number" 
                                        name="totalMarks"
                                        value={educationData.totalMarks}
                                        onChange={handleEduChange}
                                        required
                                    />
                                </MDBCol>

                                <MDBCol md="6">
                                    <label className="form-label">Obtained Marks *</label>
                                    <MDBInput 
                                        type="number" 
                                        name="obtainMarks"
                                        value={educationData.obtainMarks}
                                        onChange={handleEduChange}
                                        required
                                    />
                                </MDBCol>

                                <MDBCol md="6">
                                    <label className="form-label">Percentage</label>
                                    <MDBInput 
                                        type="text" 
                                        value={educationData.percentage + '%'}
                                        disabled
                                    />
                                </MDBCol>

                                <MDBCol md="6">
                                    <label className="form-label">Passing Year *</label>
                                    <select 
                                        className="form-select"
                                        name="passingYear"
                                        value={educationData.passingYear}
                                        onChange={handleEduChange}
                                        required
                                    >
                                        <option value="">Select Year</option>
                                        {Array.from({ length: 30 }, (_, i) => {
                                            const year = 2025 - i;
                                            return <option key={year} value={year}>{year}</option>
                                        })}
                                    </select>
                                </MDBCol>

                                <MDBCol md="6">
                                    <label className="form-label">Roll Number *</label>
                                    <MDBInput 
                                        type="text" 
                                        name="rollNo"
                                        value={educationData.rollNo}
                                        onChange={handleEduChange}
                                        required
                                    />
                                </MDBCol>

                                <MDBCol md="6">
                                    <label className="form-label">Board/University *</label>
                                    <select 
                                        className="form-select"
                                        name="boardUni"
                                        value={educationData.boardUni}
                                        onChange={handleEduChange}
                                        required
                                    >
                                        <option value="">Select Board/University</option>
                                        <option value="BISE Lahore">BISE Lahore</option>
                                        <option value="BISE Multan">BISE Multan</option>
                                        <option value="Punjab University">Punjab University</option>
                                        <option value="BZU">BZU Multan</option>
                                    </select>
                                </MDBCol>
                            </MDBRow>
                        </MDBModalBody>

                        <MDBModalFooter>
                            <MDBBtn color="secondary" onClick={toggleOpen}>Close</MDBBtn>
                            <MDBBtn type="button" onClick={handleSave}>Add Record</MDBBtn>
                        </MDBModalFooter>
                    </MDBModalContent>
                </MDBModalDialog>
            </MDBModal>

            <div className="mt-4">
                <MDBBtn className='me-1' type='button' onClick={onBack}>Back</MDBBtn>
                <MDBBtn className='me-1' type='submit'>Next</MDBBtn>
            </div>
        </form>
    )
}

export default Step3