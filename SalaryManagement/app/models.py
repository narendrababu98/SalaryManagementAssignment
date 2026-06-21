from sqlalchemy import Column, Integer, String, Float, ForeignKey
from sqlalchemy.orm import relationship
from app.database import Base


class Employee(Base):
    __tablename__ = "employees"

    id = Column(Integer, primary_key=True, index=True)
    first_name = Column(String, nullable=False)
    last_name = Column(String, nullable=False, index=True)  # Indexed for search
    email = Column(String, unique=True, nullable=False)
    department = Column(String, nullable=False, index=True)  # Indexed for filtering
    country = Column(String, nullable=False, index=True)  # Indexed for filtering

    # Relationship to salary table
    salary = relationship("SalaryDetail", uselist=False, back_populates="employee", cascade="all, delete-orphan")


class SalaryDetail(Base):
    __tablename__ = "salary_details"

    id = Column(Integer, primary_key=True, index=True)
    employee_id = Column(Integer, ForeignKey("employees.id"), unique=True, nullable=False)
    base_salary = Column(Float, nullable=False)
    allowances = Column(Float, default=0.0)
    currency = Column(String, nullable=False)

    employee = relationship("Employee", back_populates="salary")
