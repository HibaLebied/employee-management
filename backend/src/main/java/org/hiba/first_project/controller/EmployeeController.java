package org.hiba.first_project.controller;

import org.hiba.first_project.dto.EmployeeDto;
import org.hiba.first_project.model.Employee;
import org.hiba.first_project.service.EmployeeService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/employees")
public class EmployeeController {

    EmployeeService service;

    public EmployeeController(EmployeeService service) {
        this.service = service;
    }
    //build addEmp REST API
  @PostMapping("/add_employee")
  public ResponseEntity<EmployeeDto> addEmployee(@RequestBody EmployeeDto employeeDto) {
      EmployeeDto savedEmp = service.addEmp(employeeDto);
      return new ResponseEntity<>(savedEmp, HttpStatus.CREATED);
  }

  @GetMapping("/{employeeId}")
  public ResponseEntity<EmployeeDto> getEmployee(@PathVariable Long employeeId) {
        EmployeeDto foundEmp = service.getEmpById(employeeId);
        return ResponseEntity.ok(foundEmp);
    }

    //Build Get All Employees REST API
    @GetMapping
    public ResponseEntity<List<EmployeeDto>> getAllEmployees() {
        List<EmployeeDto> employees = service.getAllEmps();
        return ResponseEntity.ok(employees);
    }

    @PutMapping("/{employeeId}")
    public ResponseEntity<EmployeeDto> updateEmployee(@RequestBody EmployeeDto employeeDto, @PathVariable Long employeeId) {
        EmployeeDto updatedEmp = service.updateEmp(employeeId, employeeDto);
        return ResponseEntity.ok(updatedEmp);
    }

    @DeleteMapping("/{employeeId}")
    public ResponseEntity<Void> deleteEmployee(@PathVariable Long employeeId) {
        service.deleteEmp(employeeId);
        return ResponseEntity.noContent().build();
    }
}



