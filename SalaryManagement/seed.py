import random
from sqlalchemy.orm import Session
from app.database import SessionLocal, engine,Base
from app.models import Employee, SalaryDetail
from faker import Faker

fake = Faker()

COUNTRIES = ["United States", "India", "United Kingdom", "Germany", "Canada"]
CURRENCIES = {"United States": "USD", "India": "INR", "United Kingdom": "GBP", "Germany": "EUR", "Canada": "CAD"}
DEPARTMENTS = ["Engineering", "HR", "Sales", "Marketing", "Finance", "Product"]


def seed_database():
    Base.metadata.drop_all(bind=engine)
    Base.metadata.create_all(bind=engine)

    db: Session = SessionLocal()
    print("Generating 10,000 employee records with salaries...")

    try:
        # Standard add_all works cleanly for 10,000 items in SQLite within one transaction
        employees_to_insert = []
        for i in range(10000):
            country = random.choice(COUNTRIES)
            currency = CURRENCIES[country]

            emp = Employee(
                first_name=fake.first_name(),
                last_name=fake.last_name(),
                email=f"emp{i + 1}@{fake.domain_name()}",
                department=random.choice(DEPARTMENTS),
                country=country
            )

            salary = SalaryDetail(
                base_salary=round(random.uniform(30000, 150000), 2),
                allowances=round(random.uniform(2000, 15000), 2),
                currency=currency
            )
            emp.salary = salary
            employees_to_insert.append(emp)

        # Using add_all ensures relationship cascades are honored properly
        db.add_all(employees_to_insert)
        db.commit()
        print("Successfully seeded 10,000 records with relationships!")
    except Exception as e:
        db.rollback()
        print(f"Error seeding database: {e}")
    finally:
        db.close()


if __name__ == "__main__":
    seed_database()