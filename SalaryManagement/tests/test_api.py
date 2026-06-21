import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool  # <-- 1. Import StaticPool

# Import Base first, then models immediately to register schemas in metadata
from app.database import Base, get_db
from app.models import Employee, SalaryDetail
from app.main import app

# 2. Add StaticPool to poolclass
TEST_DATABASE_URL = "sqlite:///:memory:"
engine = create_engine(
    TEST_DATABASE_URL,
    connect_args={"check_same_thread": False},
    poolclass=StaticPool  # Forces SQLAlchemy to maintain a single shared connection
)
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)


@pytest.fixture(scope="function")
def db_session():
    # 3. Open a persistent connection to keep the in-memory DB alive
    connection = engine.connect()
    Base.metadata.create_all(bind=connection)

    # Bind the session to the persistent connection
    db = TestingSessionLocal(bind=connection)

    try:
        # Seed test data
        emp1 = Employee(id=1, first_name="Jane", last_name="Doe", email="jane@acme.com", department="Engineering",
                        country="India")
        emp1.salary = SalaryDetail(employee_id=1, base_salary=100000.0, allowances=5000.0, currency="INR")

        emp2 = Employee(id=2, first_name="John", last_name="Smith", email="john@acme.com", department="HR",
                        country="United States")
        emp2.salary = SalaryDetail(employee_id=2, base_salary=80000.0, allowances=2000.0, currency="USD")

        db.add_all([emp1, emp2])
        db.commit()
        yield db
    finally:
        db.close()
        Base.metadata.drop_all(bind=connection)
        connection.close()  # Now it's safe to tear down the DB


@pytest.fixture(scope="function")
def client(db_session):
    def override_get_db():
        try:
            yield db_session
        finally:
            pass

    app.dependency_overrides[get_db] = override_get_db
    yield TestClient(app)
    app.dependency_overrides.clear()


# 2. Test Cases
def test_get_employees_without_filters(client):
    response = client.get("/api/employees?page=1&limit=10")
    assert response.status_code == 200
    data = response.json()
    assert data["total_count"] == 2
    assert len(data["data"]) == 2


def test_get_employees_with_country_filter(client):
    response = client.get("/api/employees?country=India")
    assert response.status_code == 200
    data = response.json()
    assert data["total_count"] == 1
    assert data["data"][0]["first_name"] == "Jane"


def test_update_employee_salary(client):
    payload = {"base_salary": 120000.0, "allowances": 6000.0}
    response = client.put("/api/employees/1/salary", json=payload)
    assert response.status_code == 200

    verify_response = client.get("/api/employees")
    updated_emp = verify_response.json()["data"][0]
    assert updated_emp["salary"]["base_salary"] == 120000.0