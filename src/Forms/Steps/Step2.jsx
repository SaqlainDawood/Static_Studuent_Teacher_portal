import React from 'react'
import { useState } from 'react';
import { MDBRow, MDBCol, MDBBtn, MDBInputGroup, MDBIcon } from 'mdb-react-ui-kit'
import { toast } from 'react-toastify'

const Step2 = ({ onSubmit, onBack }) => {
    const [formData, setFormData] = useState({
        motherName: '',
        fatherName: '',
        fatherCnic: '',
        fatherMobile: '',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value })
    }

    const validateForm = () => {
        if (!formData.fatherName) {
            toast.error("Please enter father's name");
            return false;
        }

        // CNIC validation (if provided)
        if (formData.fatherCnic && !/^[0-9]{13}$/.test(formData.fatherCnic)) {
            toast.error("Father CNIC must be 13 digits");
            return false;
        }

        // Mobile validation (if provided)
        if (formData.fatherMobile && !/^[0-9]{11}$/.test(formData.fatherMobile)) {
            toast.error("Father mobile must be 11 digits");
            return false;
        }

        return true;
    }

    const submit = (e) => {
        e.preventDefault();
        
        if (!validateForm()) {
            return;
        }

        onSubmit(formData);
        toast.success("Family details saved! Moving to next step...");
    }

    return (
        <form onSubmit={submit}>
            <h4 className="mb-3 text-primary">Family Details</h4>
            
            <MDBRow className="g-3 mb-4">
                <MDBCol md="6">
                    <label className="form-label">Mother Name</label>
                    <MDBInputGroup className="mb-0">
                        <span className="input-group-text">
                            <MDBIcon fas icon="user" />
                        </span>
                        <input
                            type="text"
                            className="form-control"
                            name="motherName"
                            placeholder="Mother's full name"
                            value={formData.motherName}
                            onChange={handleChange}
                        />
                    </MDBInputGroup>
                </MDBCol>
                
                <MDBCol md="6">
                    <label className="form-label">Father Name *</label>
                    <MDBInputGroup className="mb-0">
                        <span className="input-group-text">
                            <MDBIcon fas icon="user" />
                        </span>
                        <input
                            type="text"
                            className="form-control"
                            name="fatherName"
                            placeholder="Father's full name"
                            value={formData.fatherName}
                            onChange={handleChange}
                            required
                        />
                    </MDBInputGroup>
                </MDBCol>
            </MDBRow>

            <MDBRow className="g-3 mb-4">
                <MDBCol md="6">
                    <label className="form-label">Father CNIC</label>
                    <MDBInputGroup className="mb-0">
                        <span className="input-group-text">
                            <MDBIcon fas icon="id-card" />
                        </span>
                        <input
                            type="text"
                            className="form-control"
                            name="fatherCnic"
                            placeholder="1234512345671"
                            maxLength="13"
                            value={formData.fatherCnic}
                            onChange={handleChange}
                        />
                    </MDBInputGroup>
                </MDBCol>
                
                <MDBCol md="6">
                    <label className="form-label">Father Mobile No</label>
                    <MDBInputGroup className="mb-0">
                        <span className="input-group-text">
                            <MDBIcon fas icon="mobile-alt" />
                        </span>
                        <input
                            type="tel"
                            className="form-control"
                            name="fatherMobile"
                            placeholder="03001234567"
                            maxLength="11"
                            value={formData.fatherMobile}
                            onChange={handleChange}
                        />
                    </MDBInputGroup>
                </MDBCol>
            </MDBRow>
            
            <MDBBtn className='me-1' type='button' onClick={onBack}>Back</MDBBtn>
            <MDBBtn className='me-1' type='submit'>Next</MDBBtn>
        </form>
    )
}

export default Step2