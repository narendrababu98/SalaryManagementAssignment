import React from 'react';
import { Table, Button, Pagination } from 'react-bootstrap';
import { Edit2, ChevronLeft, ChevronRight } from 'lucide-react';

export default function EmployeeTable({ employees, totalCount, page, setPage, totalPages, onEditClick }) {
  return (
    <div className="bg-white rounded shadow-sm overflow-hidden">
      <Table responsive hover className="mb-0 align-middle">
        <thead className="table-light">
          <tr>
            <th>ID</th>
            <th>Employee Name</th>
            <th>Department</th>
            <th>Country</th>
            <th>Base Salary</th>
            <th>Allowances</th>
            <th>Currency</th>
            <th className="text-center">Action</th>
          </tr>
        </thead>
        <tbody>
          {employees.length > 0 ? (
            employees.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.id}</td>
                <td className="fw-semibold">{emp.first_name} {emp.last_name}</td>
                <td>{emp.department}</td>
                <td>{emp.country}</td>
                <td>{emp.salary.base_salary.toLocaleString()}</td>
                <td>{emp.salary.allowances.toLocaleString()}</td>
                <td><span className="badge bg-secondary">{emp.salary.currency}</span></td>
                <td className="text-center">
                  <Button 
                    variant="outline-primary" 
                    size="sm" 
                    onClick={() => onEditClick(emp)}
                  >
                    <Edit2 size={14} className="me-1" /> Adjust
                  </Button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="8" className="text-center py-4 text-muted">
                No operational employee records match criteria.
              </td>
            </tr>
          )}
        </tbody>
      </Table>

      {/* Pagination Section */}
      {totalPages > 1 && (
        <div className="d-flex justify-content-between align-items-center p-3 border-top bg-light">
          <span className="text-muted small">
            Showing page {page} of {totalPages} ({totalCount} records total)
          </span>
          <Pagination className="mb-0">
            <Pagination.Prev disabled={page === 1} onClick={() => setPage(p => p - 1)} />
            <Pagination.Item active>{page}</Pagination.Item>
            <Pagination.Next disabled={page === totalPages} onClick={() => setPage(p => p + 1)} />
          </Pagination>
        </div>
      )}
    </div>
  );
}