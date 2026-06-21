from fastapi import FastAPI, Depends, Query,HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session, joinedload
from sqlalchemy import func
from app.database import get_db
from app.models import Employee, SalaryDetail
from app.schemas import PaginatedEmployeeResponse,SalaryUpdateSchema
import uvicorn

app = FastAPI(title="ACME Global Salary Management API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/employees", response_model=PaginatedEmployeeResponse)
def get_employees(
        page: int = Query(1, ge=1),
        limit: int = Query(25, ge=1, le=100),
        search: str = Query(None),
        department: str = Query(None),
        country: str = Query(None),
        db: Session = Depends(get_db)
):
    # Eagerly load salary using joinedload to eliminate the 500 serialization error
    query = db.query(Employee).options(joinedload(Employee.salary))

    # Safely skip filters if they are not provided
    if search and search.strip():
        query = query.filter(
            (Employee.first_name.ilike(f"%{search}%")) |
            (Employee.last_name.ilike(f"%{search}%"))
        )
    if department and department.strip():
        query = query.filter(Employee.department == department)
    if country and country.strip():
        query = query.filter(Employee.country == country)

    total_count = query.count()

    offset = (page - 1) * limit
    results = query.offset(offset).limit(limit).all()

    return {
        "total_count": total_count,
        "page": page,
        "limit": limit,
        "data": results
    }


@app.get("/api/analytics")
def get_analytics(db: Session = Depends(get_db)):
    """Provides fast aggregation metrics to build dashboard charts"""
    total_employees = db.query(Employee).count()

    # Calculate stats grouped by country
    country_stats = db.query(
        Employee.country,
        func.count(Employee.id).label("count"),
        func.sum(SalaryDetail.base_salary + SalaryDetail.allowances).label("total_spend")
    ).join(SalaryDetail).group_by(Employee.country).all()

    return {
        "total_employees": total_employees,
        "geography_distribution": [
            {"country": row[0], "count": row[1], "estimated_payroll": round(row[2] or 0, 2)}
            for row in country_stats
        ]
    }


@app.put("/api/employees/{employee_id}/salary")
def update_employee_salary(
        employee_id: int,
        payload: SalaryUpdateSchema,
        db: Session = Depends(get_db)
):
    salary_record = db.query(SalaryDetail).filter(SalaryDetail.employee_id == employee_id).first()

    if not salary_record:
        raise HTTPException(status_code=404, detail="Employee salary profile not found")

    salary_record.base_salary = payload.base_salary
    salary_record.allowances = payload.allowances
    db.commit()

    return {"message": "Salary updated successfully", "employee_id": employee_id}


if __name__ == "__main__":
    uvicorn.run(app, host="127.0.0.1", port=8000)
