const BASE_URL = "http://127.0.0.1:8000/api";

export const api = {
  // Fetch paginated, searchable, and filtered employees
  getEmployees: async (page = 1, limit = 25, search = "", country = "", department = "") => {
    const params = new URLSearchParams({
      page,
      limit,
      search: search || "",
      country: country || "",
      department: department || ""
    });
    const response = await fetch(`${BASE_URL}/employees?${params}`);
    return response.json();
  },

  // Fetch analytics data for cards and overview
  getAnalytics: async () => {
    const response = await fetch(`${BASE_URL}/analytics`);
    return response.json();
  },

  // Update employee compensation values
  updateSalary: async (employeeId, baseSalary, allowances) => {
    const response = await fetch(`${BASE_URL}/employees/${employeeId}/salary`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ base_salary: parseFloat(baseSalary), allowances: parseFloat(allowances) })
    });
    return response.json();
  }
};