import React, { useEffect, useState, useCallback } from 'react';
import { Container, Form, Row, Col, Button, Navbar } from 'react-bootstrap';
import { RefreshCw } from 'lucide-react';
import { api } from './api';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import EmployeeTable from './components/EmployeeTable'; // Import it here
import UpdateSalaryModal from './components/UpdateSalaryModal';

export default function App() {
  const [employees, setEmployees] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [totalCount, setTotalCount] = useState(0);
  
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [country, setCountry] = useState("");
  const [department, setDepartment] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  const fetchDashboardData = useCallback(async () => {
    try {
      const empData = await api.getEmployees(page, 15, search, country, department);
      setEmployees(empData.data);
      setTotalCount(empData.total_count);

      const analyticData = await api.getAnalytics();
      setAnalytics(analyticData);
    } catch (err) {
      console.error("Error connecting to data endpoints:", err);
    }
  }, [page, search, country, department]);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  const handleSaveSalary = async (id, base, allowances) => {
    await api.updateSalary(id, base, allowances);
    setShowModal(false);
    fetchDashboardData();
  };

  const handleEditClick = (employee) => {
    setSelectedEmployee(employee);
    setShowModal(true);
  };

  const totalPages = Math.ceil(totalCount / 15);

  return (
    <div className="bg-light min-vh-100">
      <Navbar bg="white" className="border-bottom mb-4 shadow-sm">
        <Container>
          <Navbar.Brand className="fw-bold text-dark">💼 ACME Salary Management Console</Navbar.Brand>
        </Container>
      </Navbar>

      <Container>
        <AnalyticsDashboard stats={analytics} />

        {/* Filter Toolbar */}
        <div className="bg-white p-3 rounded shadow-sm mb-4">
          <Row className="g-2">
            <Col md={5}>
              <Form.Control 
                placeholder="Search employees by name..." 
                value={search} 
                onChange={(e) => { setSearch(e.target.value); setPage(1); }} 
              />
            </Col>
            <Col md={3}>
              <Form.Select value={country} onChange={(e) => { setCountry(e.target.value); setPage(1); }}>
                <option value="">All Countries</option>
                <option value="United States">United States</option>
                <option value="India">India</option>
                <option value="United Kingdom">United Kingdom</option>
                <option value="Germany">Germany</option>
                <option value="Canada">Canada</option>
              </Form.Select>
            </Col>
            <Col md={3}>
              <Form.Select value={department} onChange={(e) => { setDepartment(e.target.value); setPage(1); }}>
                <option value="">All Departments</option>
                <option value="Engineering">Engineering</option>
                <option value="HR">HR</option>
                <option value="Sales">Sales</option>
                <option value="Marketing">Marketing</option>
                <option value="Finance">Finance</option>
                <option value="Product">Product</option>
              </Form.Select>
            </Col>
            <Col md={1}>
              <Button variant="outline-secondary" className="w-100" onClick={fetchDashboardData}>
                <RefreshCw size={16} />
              </Button>
            </Col>
          </Row>
        </div>

        {/* Clean, Modular Employee Grid */}
        <EmployeeTable 
          employees={employees}
          totalCount={totalCount}
          page={page}
          setPage={setPage}
          totalPages={totalPages}
          onEditClick={handleEditClick}
        />
      </Container>

      <UpdateSalaryModal 
        show={showModal} 
        handleClose={() => setShowModal(false)} 
        employee={selectedEmployee} 
        onSave={handleSaveSalary} 
      />
    </div>
  );
}