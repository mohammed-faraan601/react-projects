package com.myprojects.employee_management_api.service;

import com.myprojects.employee_management_api.model.Employee;
import com.myprojects.employee_management_api.repository.EmployeeRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Random;

@Service
public class EmployeeServiceImplementation implements EmployeeService {

    @Autowired
    private EmployeeRepo empRepo;

    @Override
    public void addEmployee(Employee emp) {
        Random random = new Random();
        int id = random.nextInt(1111, 9999);
        emp.setId(id);
        empRepo.save(emp);
    }

    @Override
    public List<Employee> getAllEmployees() {
        return empRepo.findAll();
    }

    @Override
    public Employee getEmployeeById(int id) {
        return empRepo.findById(id).orElse(null);
    }

    @Override
    public void updateEmployee(int id, Employee emp) {
        empRepo.findById(id).ifPresent(existingEmp -> {
            existingEmp.setName(emp.getName());
            existingEmp.setEmail(emp.getEmail());
            existingEmp.setAddress(emp.getAddress());
            existingEmp.setSalary(emp.getSalary());
            empRepo.save(existingEmp);
        });
    }

    @Override
    public void deleteEmployee(int id) {
        if (empRepo.existsById(id)) {
            empRepo.deleteById(id);
        }
    }
}
