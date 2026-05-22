import React from 'react';

export default function DeleteModal({ show, doctorName, onConfirm, onCancel }) {
  if (!show) return null;

  return (
    <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content shadow-lg border-0" style={{ borderRadius: '12px' }}>
          <div className="modal-header border-0 pb-0">
            <h5 className="modal-title text-danger fw-bold">
              <i className="fa-solid fa-triangle-exclamation me-2"></i>Confirm Deletion
            </h5>
            <button type="button" className="btn-close" onClick={onCancel} aria-label="Close"></button>
          </div>
          <div className="modal-body py-3">
            <p className="mb-0 text-muted">
              Are you sure you want to delete the doctor profile of <strong className="text-dark">{doctorName}</strong>? 
              This action is permanent and cannot be undone.
            </p>
          </div>
          <div className="modal-footer border-0 pt-0">
            <button type="button" className="btn btn-light" onClick={onCancel}>
              Cancel
            </button>
            <button type="button" className="btn btn-danger" onClick={onConfirm}>
              Confirm Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
