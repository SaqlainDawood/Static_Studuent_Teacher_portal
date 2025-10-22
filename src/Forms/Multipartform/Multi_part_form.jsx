import React, { useState } from "react";
import { MDBContainer, MDBRow, MDBCol } from 'mdb-react-ui-kit'
import Step1 from "../Steps/Step1";
import Step2 from "../Steps/Step2";
import Step3 from "../Steps/Step3";
import Step4 from "../Steps/Step4";
import { useNavigate } from 'react-router-dom'
import { toast } from "react-toastify";

const MultiPartForm = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        step1: null,
        step2: null,
        step3: null,
        step4: null
    });
    const [loading, setLoading] = useState(false);

    const next = () => setStep((nxt) => nxt + 1);
    const previous = () => setStep((prev) => prev - 1);

    // Handle Step 1 - Personal Details
    const handleStep1Submit = async (step1Data) => {
        try {
            setLoading(true);
            
            // Simulate processing delay
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            // Store step1 data
            setFormData(prev => ({
                ...prev,
                step1: step1Data
            }));
            
            toast.success("Personal details saved successfully!");
            next();
        } catch (error) {
            toast.error("Error saving personal details");
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    // Handle Step 2 - Family Details
    const handleStep2Submit = async (step2Data) => {
        try {
            setLoading(true);
            
            // Simulate processing delay
            await new Promise(resolve => setTimeout(resolve, 800));
            
            // Store step2 data
            setFormData(prev => ({
                ...prev,
                step2: step2Data
            }));
            
            toast.success("Family details saved successfully!");
            next();
        } catch (error) {
            toast.error("Error saving family details");
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    // Handle Step 3 - Academic Details
    const handleStep3Submit = async (step3Data) => {
        try {
            setLoading(true);
            
            // Simulate processing delay
            await new Promise(resolve => setTimeout(resolve, 800));
            
            // Store step3 data
            setFormData(prev => ({
                ...prev,
                step3: step3Data
            }));
            
            toast.success("Academic details saved successfully!");
            next();
        } catch (error) {
            toast.error("Error saving academic details");
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    // Handle Step 4 - Enrollment Details (Final Submission)
    const handleStep4Submit = async (step4Data) => {
        try {
            setLoading(true);
            
            // Simulate processing delay
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            // Store step4 data
            setFormData(prev => ({
                ...prev,
                step4: step4Data
            }));

            // Combine all form data
            const completeFormData = {
                ...formData.step1,
                ...formData.step2,
                education: formData.step3,
                enrollment: step4Data
            };

            // Display final data in console (for demo)
            console.log("Complete Form Data:", completeFormData);
            
            // Show success message
            toast.success("🎉 Registration completed successfully!");
            
            // Optionally navigate to success page or show summary
            setTimeout(() => {
                // You can navigate to a success page or show a summary
                // navigate("/registration-success");
                
                // Or show an alert with summary
                alert(`Registration Successful!\n\nStudent: ${formData.step1?.firstName} ${formData.step1?.lastName}\nProgram: ${step4Data.program}\nDepartment: ${step4Data.department}`);
                
                // Reset form if needed
                setStep(1);
                setFormData({
                    step1: null,
                    step2: null,
                    step3: null,
                    step4: null
                });
            }, 2000);

        } catch (error) {
            toast.error("Error completing registration");
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    // Form Summary Component (Optional)
    const FormSummary = () => (
        <div className="mt-4 p-4 border rounded">
            <h5 className="text-primary mb-3">Form Summary</h5>
            <MDBRow>
                <MDBCol md="6">
                    <strong>Personal Details:</strong> {formData.step1 ? "✅ Completed" : "❌ Pending"}
                </MDBCol>
                <MDBCol md="6">
                    <strong>Family Details:</strong> {formData.step2 ? "✅ Completed" : "❌ Pending"}
                </MDBCol>
                <MDBCol md="6">
                    <strong>Academic Details:</strong> {formData.step3 ? `✅ ${formData.step3.length} records` : "❌ Pending"}
                </MDBCol>
                <MDBCol md="6">
                    <strong>Enrollment:</strong> {formData.step4 ? "✅ Completed" : "❌ Pending"}
                </MDBCol>
            </MDBRow>
        </div>
    );

    return (
        <MDBContainer className="py-5">
            <header className="mb-4">
                <h2 className="text-center text-dark">Student Registration Form</h2>
                <p className="text-center text-muted">Complete all steps to submit your application</p>
            </header>

            {/* Progress Bar */}
            <MDBRow className="mb-5 step-progress">
                <MDBCol size="md-3">
                    <div className={`progress-step ${step >= 1 ? "active" : ""}`}>
                        <span className="step-number">1</span>
                        <h6>Personal Details</h6>
                    </div>
                </MDBCol>
                <MDBCol size="md-3">
                    <div className={`progress-step ${step >= 2 ? "active" : ""}`}>
                        <span className="step-number">2</span>
                        <h6>Family Details</h6>
                    </div>
                </MDBCol>
                <MDBCol size="md-3">
                    <div className={`progress-step ${step >= 3 ? "active" : ""}`}>
                        <span className="step-number">3</span>
                        <h6>Academic Info</h6>
                    </div>
                </MDBCol>
                <MDBCol size="md-3">
                    <div className={`progress-step ${step >= 4 ? "active" : ""}`}>
                        <span className="step-number">4</span>
                        <h6>Enrollment</h6>
                    </div>
                </MDBCol>
            </MDBRow>

            {/* Current Step Display */}
            <div className="mb-4">
                <div className="text-center">
                    <span className="badge bg-primary p-2">Step {step} of 4</span>
                </div>
            </div>

            {/* Form Steps */}
            <div>
                {step === 1 && <Step1 onSubmit={handleStep1Submit} loading={loading} />}
                {step === 2 && <Step2 onSubmit={handleStep2Submit} onBack={previous} />}
                {step === 3 && <Step3 onSubmit={handleStep3Submit} onBack={previous} />}
                {step === 4 && <Step4 onSubmit={handleStep4Submit} onBack={previous} />}
            </div>

            {/* Form Summary (Optional) */}
            {(step === 2 || step === 3 || step === 4) && <FormSummary />}

            {/* Debug Info (Remove in production) */}
            {process.env.NODE_ENV === 'development' && (
                <div className="mt-4 p-3 border rounded bg-light">
                    <small className="text-muted">
                        <strong>Debug Info:</strong> Current Step: {step} | 
                        Step1 Data: {formData.step1 ? "✅" : "❌"} | 
                        Step2 Data: {formData.step2 ? "✅" : "❌"} | 
                        Step3 Data: {formData.step3 ? `✅ ${formData.step3.length} records` : "❌"} | 
                        Step4 Data: {formData.step4 ? "✅" : "❌"}
                    </small>
                </div>
            )}
        </MDBContainer>
    );
}

export default MultiPartForm;