package com.myprojects.employee_management_api.controller;

import com.myprojects.employee_management_api.model.Employee;
import com.myprojects.employee_management_api.service.EmployeeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/emp")
public class EmployeeController {

    @Autowired
    private EmployeeService employeeService;

    @PostMapping("/add")
    public ResponseEntity<String> addEmployee(@RequestBody Employee emp) {
        if (employeeService.getEmployeeById(emp.getId()) != null) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body("Employee already exists.");
        }
        employeeService.addEmployee(emp);
        return ResponseEntity.status(HttpStatus.CREATED).body("Employee added successfully.");
    }

    @GetMapping("/getAll")
    public ResponseEntity<List<Employee>> getAllEmployees() {
        return ResponseEntity.ok(employeeService.getAllEmployees());
    }

    @GetMapping("/get/{id}")
    public ResponseEntity<?> getEmployeeById(@PathVariable int id) {
        Employee employee = employeeService.getEmployeeById(id);
        return employee != null ?
                ResponseEntity.ok(employee) :
                ResponseEntity.status(HttpStatus.NOT_FOUND).body("Employee not found.");
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<String> updateEmployee(@PathVariable int id, @RequestBody Employee emp) {
        if (employeeService.getEmployeeById(id) != null) {
            employeeService.updateEmployee(id, emp);
            return ResponseEntity.ok("Employee updated successfully.");
        }
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Employee not found.");
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String> deleteEmployee(@PathVariable int id) {
        if (employeeService.getEmployeeById(id) != null) {
            employeeService.deleteEmployee(id);
            return ResponseEntity.ok("Employee deleted successfully.");
        }
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Employee not found.");
    }
}
