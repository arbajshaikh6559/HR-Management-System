// lib/data.ts

export type Employee = {
  id: number;
  name: string;
  email: string;
  role: "admin" | "manager" | "employee";
};

export const employees: Employee[] = [
  { id: 1, name: "Admin User", email: "admin@test.com", role: "admin" },
  { id: 2, name: "Manager One", email: "manager1@test.com", role: "manager" },
  { id: 3, name: "Manager Two", email: "manager2@test.com", role: "manager" },
  { id: 4, name: "Employee A", email: "empA@test.com", role: "employee" },
  { id: 5, name: "Employee B", email: "empB@test.com", role: "employee" },
];

// many-to-many relation
export const employeeManagerMap: {
  employeeId: number;
  managerIds: number[];
}[] = [
  { employeeId: 4, managerIds: [2, 3] },
  { employeeId: 5, managerIds: [2] },
];
