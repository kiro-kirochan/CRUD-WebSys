import React, { useState, useEffect } from 'react';
import DoctorList from './components/DoctorList';
import DoctorForm from './components/DoctorForm';
import DeleteModal from './components/DeleteModal';

export default function App() {
  // Views: 'list' | 'create' | 'edit'
  const [view, setView] = useState('list');
  const [doctors, setDoctors] = useState([]);
  const [specializations, setSpecializations] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  
  // Search & Filter state
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSpec, setFilterSpec] = useState('');

  // Modals & Notifications
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [doctorToDelete, setDoctorToDelete] = useState(null);
  const [alert, setAlert] = useState(null); // { type: 'success'|'danger', message: '' }
  const [backendErrors, setBackendErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // Load doctors from API on search, filter, or view changes
  useEffect(() => {
    fetchDoctors();
  }, [searchTerm, filterSpec]);

  // Load initial specializations
  useEffect(() => {
    fetchSpecializations();
  }, []);

  const fetchDoctors = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (searchTerm) params.append('search', searchTerm);
      if (filterSpec) params.append('specialization', filterSpec);

      const res = await fetch(`/api/doctors?${params.toString()}`);
      const data = await res.json();
      if (data.success) {
        setDoctors(data.data);
      }
    } catch (err) {
      triggerAlert('danger', 'Failed to fetch medical directory records.');
    } finally {
      setLoading(false);
    }
  };

  const fetchSpecializations = async () => {
    try {
      const res = await fetch('/api/doctors/specializations');
      const data = await res.json();
      if (data.success) {
        setSpecializations(data.data);
      }
    } catch (err) {
      console.error('Error fetching specializations:', err);
    }
  };

  const triggerAlert = (type, message) => {
    setAlert({ type, message });
    setTimeout(() => setAlert(null), 5000); // clear after 5s
  };

  // Create or Update doctor
  const handleSave = async (formData) => {
    setBackendErrors({});
    const url = view === 'edit' ? `/api/doctors/${selectedDoctor.id}` : '/api/doctors';
    const method = view === 'edit' ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const data = await res.json();

      if (res.status === 422) {
        // Validation failed
        const formattedErrors = {};
        if (data.errors) {
          Object.keys(data.errors).forEach(key => {
            formattedErrors[key] = data.errors[key][0]; // get the first error
          });
        }
        setBackendErrors(formattedErrors);
        triggerAlert('danger', 'Validation errors occurred. Please check the form fields.');
      } else if (data.success) {
        triggerAlert('success', data.message);
        fetchDoctors();
        fetchSpecializations();
        setView('list');
        setSelectedDoctor(null);
      } else {
        triggerAlert('danger', data.message || 'An error occurred while saving.');
      }
    } catch (err) {
      triggerAlert('danger', 'Network error. Failed to save doctor details.');
    }
  };

  // Edit handler
  const handleEdit = (doctor) => {
    setSelectedDoctor(doctor);
    setView('edit');
  };

  // Delete handlers (trigger confirmation dialog)
  const handleDeleteRequest = (doctor) => {
    setDoctorToDelete(doctor);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (!doctorToDelete) return;
    try {
      const res = await fetch(`/api/doctors/${doctorToDelete.id}`, {
        method: 'DELETE',
        headers: {
          'Accept': 'application/json'
        }
      });
      const data = await res.json();
      if (data.success) {
        triggerAlert('success', data.message);
        fetchDoctors();
        fetchSpecializations();
      } else {
        triggerAlert('danger', data.message || 'Failed to delete record.');
      }
    } catch (err) {
      triggerAlert('danger', 'Network error. Failed to delete doctor.');
    } finally {
      setShowDeleteModal(false);
      setDoctorToDelete(null);
    }
  };

  return (
    <div>
      {/* Top Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark py-3 shadow-sm mb-4">
        <div className="container">
          <a className="navbar-brand d-flex align-items-center gap-2" href="#">
            <i className="fa-solid fa-hospital-user fs-4 text-primary"></i>
            <span>HMS Portal <span className="fw-light text-muted">|</span> Admin</span>
          </a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
            <ul className="navbar-nav align-items-center gap-2">
              <li className="nav-item">
                <a className="nav-link active px-3" href="#">
                  <i className="fa-solid fa-user-doctor me-1.5"></i>Doctors
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link disabled px-3" href="#">
                  <i className="fa-solid fa-hospital-user me-1.5"></i>Patients
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link disabled px-3" href="#">
                  <i className="fa-solid fa-calendar-check me-1.5"></i>Appointments
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Main Container */}
      <div className="container pb-5">
        
        {/* Notifications and Toasts */}
        {alert && (
          <div className={`alert alert-${alert.type} alert-dismissible fade show border-0 shadow-sm mb-4 d-flex align-items-center justify-content-between`} role="alert">
            <div className="d-flex align-items-center gap-2">
              <i className={`fa-solid ${alert.type === 'success' ? 'fa-circle-check text-success' : 'fa-circle-exclamation text-danger'} fs-5`}></i>
              <div>{alert.message}</div>
            </div>
            <button type="button" className="btn-close shadow-none" onClick={() => setAlert(null)} aria-label="Close"></button>
          </div>
        )}

        {/* Dynamic Views rendering */}
        {view === 'list' ? (
          <DoctorList
            doctors={doctors}
            specializations={specializations}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            filterSpec={filterSpec}
            setFilterSpec={setFilterSpec}
            onEdit={handleEdit}
            onDelete={handleDeleteRequest}
            onAddNew={() => { setView('create'); setSelectedDoctor(null); }}
          />
        ) : (
          <DoctorForm
            doctor={selectedDoctor}
            onSave={handleSave}
            onCancel={() => setView('list')}
            backendErrors={backendErrors}
          />
        )}
      </div>

      {/* Delete Confirmation Modal */}
      <DeleteModal
        show={showDeleteModal}
        doctorName={doctorToDelete ? doctorToDelete.name : ''}
        onConfirm={confirmDelete}
        onCancel={() => { setShowDeleteModal(false); setDoctorToDelete(null); }}
      />
    </div>
  );
}
