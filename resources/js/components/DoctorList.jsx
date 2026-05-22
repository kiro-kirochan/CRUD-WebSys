import React from 'react';

export default function DoctorList({ 
  doctors, 
  specializations,
  searchTerm, 
  setSearchTerm, 
  filterSpec, 
  setFilterSpec, 
  onEdit, 
  onDelete, 
  onAddNew 
}) {
  return (
    <div className="card border-0 shadow-sm">
      {/* Top action and header panel */}
      <div className="card-header border-bottom py-3 d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3">
        <div>
          <h4 className="card-title mb-0 fw-bold text-dark">
            <i className="fa-solid fa-user-md text-primary me-2"></i>Medical Staff Directory
          </h4>
          <p className="text-muted mb-0 small">Manage and search hospital practitioners profiles</p>
        </div>
        <button className="btn btn-primary d-flex align-items-center gap-2 shadow-sm" onClick={onAddNew}>
          <i className="fa-solid fa-plus-circle"></i>
          <span>Add New Doctor</span>
        </button>
      </div>

      {/* Filter and Search controls */}
      <div className="card-body bg-light border-bottom py-3">
        <div className="row g-3">
          {/* Live Search */}
          <div className="col-md-8">
            <div className="input-group">
              <span className="input-group-text bg-white border-end-0 text-muted">
                <i className="fa-solid fa-magnifying-glass"></i>
              </span>
              <input
                type="text"
                className="form-control border-start-0 ps-0"
                placeholder="Search doctors by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              {searchTerm && (
                <button 
                  className="btn btn-outline-secondary border-start-0 border-end-0 bg-white text-muted" 
                  type="button" 
                  onClick={() => setSearchTerm('')}
                >
                  <i className="fa-solid fa-times"></i>
                </button>
              )}
            </div>
          </div>

          {/* Specialization Filter */}
          <div className="col-md-4">
            <div className="input-group">
              <span className="input-group-text bg-white text-muted">
                <i className="fa-solid fa-filter"></i>
              </span>
              <select
                className="form-select"
                value={filterSpec}
                onChange={(e) => setFilterSpec(e.target.value)}
              >
                <option value="">All Specializations</option>
                {specializations.map(spec => (
                  <option key={spec} value={spec}>{spec}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Records Table */}
      <div className="card-body p-0">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead>
              <tr>
                <th className="ps-4">Doctor Details</th>
                <th>Specialization</th>
                <th>Consultation Fee</th>
                <th>Date Added</th>
                <th className="text-end pe-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {doctors.length > 0 ? (
                doctors.map((doc) => (
                  <tr key={doc.id}>
                    {/* Doctor Info */}
                    <td className="ps-4 py-3">
                      <div className="d-flex align-items-center">
                        <div className="avatar-placeholder bg-primary-subtle text-primary rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: '42px', height: '42px', fontWeight: '600' }}>
                          {doc.name.replace('Dr. ', '').substring(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <div className="fw-semibold text-dark mb-0">{doc.name}</div>
                          <span className="text-muted small">{doc.email}</span>
                        </div>
                      </div>
                    </td>
                    
                    {/* Specialization Badge */}
                    <td>
                      <span className="badge rounded-pill bg-light text-primary border border-primary-subtle px-2.5 py-1.5 fw-semibold" style={{ fontSize: '0.8rem' }}>
                        {doc.specialization}
                      </span>
                    </td>
                    
                    {/* Consulting Fee */}
                    <td className="fw-medium text-dark">
                      ${parseFloat(doc.docFees).toFixed(2)}
                    </td>
                    
                    {/* Created Date */}
                    <td className="text-muted small">
                      {new Date(doc.created_at).toLocaleDateString(undefined, { 
                        year: 'numeric', 
                        month: 'short', 
                        day: 'numeric' 
                      })}
                    </td>

                    {/* Action buttons */}
                    <td className="text-end pe-4">
                      <div className="d-inline-flex gap-2">
                        <button 
                          className="btn btn-sm btn-outline-primary" 
                          title="Edit Profile"
                          onClick={() => onEdit(doc)}
                        >
                          <i className="fa-solid fa-edit"></i>
                        </button>
                        <button 
                          className="btn btn-sm btn-outline-danger" 
                          title="Delete Profile"
                          onClick={() => onDelete(doc)}
                        >
                          <i className="fa-solid fa-trash-can"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center py-5">
                    <div className="text-muted mb-3">
                      <i className="fa-solid fa-user-doctor-slash fa-3x text-light-emphasis mb-2"></i>
                      <h5 className="fw-bold">No Doctors Found</h5>
                      <p className="small mb-0">Try adjusting your search keywords or filter values</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
