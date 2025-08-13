package com.myprojects.employee_management_api.service;

import com.myprojects.employee_management_api.model.Employee;

import java.util.List;

public interface EmployeeService {

    public void addEmployee(Employee emp);

    public List<Employee> getAllEmployees();

    public Employee getEmployeeById(int id);

    public void updateEmployee(int id, Employee emp);

    public void deleteEmployee(int id);
}
