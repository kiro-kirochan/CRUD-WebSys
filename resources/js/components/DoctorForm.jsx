import React, { useState, useEffect } from 'react';

const SPECIALIZATIONS = [
  'Cardiology',
  'Pediatrics',
  'Dermatology',
  'Neurology',
  'General Medicine',
  'Orthopedics',
  'Oncology',
  'Psychiatry'
];

export default function DoctorForm({ doctor, onSave, onCancel, backendErrors }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    specialization: '',
    docFees: ''
  });
  
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (doctor) {
      setFormData({
        name: doctor.name || '',
        email: doctor.email || '',
        password: '', // blank by default when editing
        specialization: doctor.specialization || '',
        docFees: doctor.docFees || ''
      });
    } else {
      setFormData({
        name: '',
        email: '',
        password: '',
        specialization: '',
        docFees: ''
      });
    }
    setErrors({});
  }, [doctor]);

  // Combine local and backend validation errors
  const allErrors = { ...errors, ...backendErrors };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear validation error when typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Doctor name is required';
    
    if (!formData.email.trim()) {
      tempErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Email address is invalid';
    }

    // Password is required only for new records
    if (!doctor && !formData.password) {
      tempErrors.password = 'Password is required for registration';
    } else if (formData.password && formData.password.length < 6) {
      tempErrors.password = 'Password must be at least 6 characters';
    }

    if (!formData.specialization) {
      tempErrors.specialization = 'Please select a specialization';
    }

    if (formData.docFees === '') {
      tempErrors.docFees = 'Consultation fees is required';
    } else if (isNaN(formData.docFees) || Number(formData.docFees) < 0) {
      tempErrors.docFees = 'Fees must be a positive number';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onSave(formData);
    }
  };

  return (
    <div className="card border-0 shadow-sm">
      <div className="card-header border-bottom py-3">
        <h4 className="card-title mb-0 fw-bold text-primary">
          <i className={`fa-solid ${doctor ? 'fa-user-pen' : 'fa-user-plus'} me-2`}></i>
          {doctor ? 'Edit Doctor Profile' : 'Register New Doctor'}
        </h4>
        <p className="text-muted mb-0 small">
          {doctor ? 'Modify the selected doctor profile parameters below.' : 'Add a new certified medical practitioner to the system.'}
        </p>
      </div>
      <div className="card-body p-4">
        <form onSubmit={handleSubmit} noValidate>
          <div className="row g-3">
            {/* Full Name */}
            <div className="col-md-6">
              <label htmlFor="name" className="form-label fw-semibold">Full Name</label>
              <div className="input-group has-validation">
                <span className="input-group-text bg-light"><i className="fa-solid fa-user-md text-secondary"></i></span>
                <input
                  type="text"
                  className={`form-control ${allErrors.name ? 'is-invalid' : ''}`}
                  id="name"
                  name="name"
                  placeholder="e.g. Dr. Jane Doe"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
                {allErrors.name && <div className="invalid-feedback">{allErrors.name}</div>}
              </div>
            </div>

            {/* Email Address */}
            <div className="col-md-6">
              <label htmlFor="email" className="form-label fw-semibold">Email Address</label>
              <div className="input-group has-validation">
                <span className="input-group-text bg-light"><i className="fa-solid fa-envelope text-secondary"></i></span>
                <input
                  type="email"
                  className={`form-control ${allErrors.email ? 'is-invalid' : ''}`}
                  id="email"
                  name="email"
                  placeholder="name@hospital.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
                {allErrors.email && <div className="invalid-feedback">{allErrors.email}</div>}
              </div>
            </div>

            {/* Password */}
            <div className="col-md-6">
              <label htmlFor="password" className="form-label fw-semibold">
                Password {doctor && <span className="text-muted fw-normal">(Leave blank to keep current)</span>}
              </label>
              <div className="input-group has-validation">
                <span className="input-group-text bg-light"><i className="fa-solid fa-key text-secondary"></i></span>
                <input
                  type="password"
                  className={`form-control ${allErrors.password ? 'is-invalid' : ''}`}
                  id="password"
                  name="password"
                  placeholder={doctor ? "••••••••" : "Minimum 6 characters"}
                  value={formData.password}
                  onChange={handleChange}
                />
                {allErrors.password && <div className="invalid-feedback">{allErrors.password}</div>}
              </div>
            </div>

            {/* Specialization */}
            <div className="col-md-6">
              <label htmlFor="specialization" className="form-label fw-semibold">Specialization</label>
              <div className="input-group has-validation">
                <span className="input-group-text bg-light"><i className="fa-solid fa-stethoscope text-secondary"></i></span>
                <select
                  className={`form-select ${allErrors.specialization ? 'is-invalid' : ''}`}
                  id="specialization"
                  name="specialization"
                  value={formData.specialization}
                  onChange={handleChange}
                  required
                >
                  <option value="">-- Select Specialty --</option>
                  {SPECIALIZATIONS.map(spec => (
                    <option key={spec} value={spec}>{spec}</option>
                  ))}
                  {formData.specialization && !SPECIALIZATIONS.includes(formData.specialization) && (
                    <option value={formData.specialization}>{formData.specialization}</option>
                  )}
                </select>
                {allErrors.specialization && <div className="invalid-feedback">{allErrors.specialization}</div>}
              </div>
            </div>

            {/* Consultancy Fees */}
            <div className="col-md-6">
              <label htmlFor="docFees" className="form-label fw-semibold">Consultation Fees ($)</label>
              <div className="input-group has-validation">
                <span className="input-group-text bg-light"><i className="fa-solid fa-hand-holding-dollar text-secondary"></i></span>
                <input
                  type="number"
                  step="0.01"
                  className={`form-control ${allErrors.docFees ? 'is-invalid' : ''}`}
                  id="docFees"
                  name="docFees"
                  placeholder="0.00"
                  value={formData.docFees}
                  onChange={handleChange}
                  required
                />
                {allErrors.docFees && <div className="invalid-feedback">{allErrors.docFees}</div>}
              </div>
            </div>
          </div>

          <div className="mt-4 border-top pt-3 d-flex justify-content-end gap-2">
            <button type="button" className="btn btn-light" onClick={onCancel}>
              <i className="fa-solid fa-arrow-left me-1"></i> Back to Directory
            </button>
            <button type="submit" className="btn btn-primary shadow-sm px-4">
              <i className="fa-solid fa-floppy-disk me-1"></i> Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
