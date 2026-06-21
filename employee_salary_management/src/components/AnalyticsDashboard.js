import React from 'react';
import { Card, Row, Col } from 'react-bootstrap';
import { Users, DollarSign, Globe } from 'lucide-react';

export default function AnalyticsDashboard({ stats }) {
  const totalSpend = stats?.geography_distribution?.reduce((acc, curr) => acc + curr.estimated_payroll, 0) || 0;

  return (
    <Row className="mb-4">
      <Col md={4}>
        <Card className="shadow-sm border-0 bg-primary text-white">
          <Card.Body className="d-flex align-items-center justify-content-between">
            <div>
              <Card.Title className="text-uppercase small text-white-50">Total Headcount</Card.Title>
              <h2 className="mb-0 fw-bold">{stats?.total_employees || 0}</h2>
            </div>
            <Users size={40} className="text-white-50" />
          </Card.Body>
        </Card>
      </Col>
      <Col md={4}>
        <Card className="shadow-sm border-0 bg-success text-white">
          <Card.Body className="d-flex align-items-center justify-content-between">
            <div>
              <Card.Title className="text-uppercase small text-white-50">Estimated Global Payroll</Card.Title>
              <h2 className="mb-0 fw-bold">${totalSpend.toLocaleString(undefined, {maximumFractionDigits: 0})}</h2>
            </div>
            <DollarSign size={40} className="text-white-50" />
          </Card.Body>
        </Card>
      </Col>
      <Col md={4}>
        <Card className="shadow-sm border-0 bg-dark text-white">
          <Card.Body className="d-flex align-items-center justify-content-between">
            <div>
              <Card.Title className="text-uppercase small text-white-50">Operating Countries</Card.Title>
              <h2 className="mb-0 fw-bold">{stats?.geography_distribution?.length || 0}</h2>
            </div>
            <Globe size={40} className="text-white-50" />
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );
}