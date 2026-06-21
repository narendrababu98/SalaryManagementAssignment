from pydantic import BaseModel, EmailStr


class SalaryDetailSchema(BaseModel):
    base_salary: float
    allowances: float
    currency: str

    class Config:
        from_attributes = True


class EmployeeResponse(BaseModel):
    id: int
    first_name: str
    last_name: str
    email: EmailStr
    department: str
    country: str
    salary: SalaryDetailSchema

    class Config:
        from_attributes = True


class PaginatedEmployeeResponse(BaseModel):
    total_count: int
    page: int
    limit: int
    data: list[EmployeeResponse]


class SalaryUpdateSchema(BaseModel):
    base_salary: float
    allowances: float
