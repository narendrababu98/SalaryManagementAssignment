import React, { useState, useEffect } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';

export default function UpdateSalaryModal({ show, handleClose, employee, onSave }) {
  const [base, setBase] = useState(0);
  const [allowances, setAllowances] = useState(0);

  useEffect(() => {
    if (employee) {
      setBase(employee.salary.base_salary);
      setAllowances(employee.salary.allowances);
    }
  }, [employee]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(employee.id, base, allowances);
  };

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Manage Compensation</Modal.Title>
      </Modal.Header>
      <Form onSubmit={handleSubmit}>
        <Modal.Body>
          {employee && (
            <p className="text-muted">Updating record for <strong>{employee.first_name} {employee.last_name}</strong></p>
          )}
          <Form.Group className="mb-3">
            <Form.Label>Base Salary ({employee?.salary.currency})</Form.Label>
            <Form.Control type="number" value={base} onChange={(e) => setBase(e.target.value)} required />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Allowances ({employee?.salary.currency})</Form.Label>
            <Form.Control type="number" value={allowances} onChange={(e) => setAllowances(e.target.value)} required />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>Cancel</Button>
          <Button variant="primary" type="submit">Save Adjustments</Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}