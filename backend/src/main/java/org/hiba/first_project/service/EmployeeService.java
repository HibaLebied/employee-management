package org.hiba.first_project.service;

import lombok.AllArgsConstructor;
import org.hiba.first_project.dto.EmployeeDto;
import org.hiba.first_project.mapper.EmployeeMapper;
import org.hiba.first_project.model.Employee;
import org.hiba.first_project.repository.EmployeeRep;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
@AllArgsConstructor
public class EmployeeService {
    EmployeeRep employeeRep;

    public EmployeeDto addEmp(EmployeeDto employeeDto) {
        Employee employee = EmployeeMapper.mapToEmployee(employeeDto);
        Employee savedtEmp = employeeRep.save(employee);
        return EmployeeMapper.mapToEmployeeDto(savedtEmp);
    }

    public EmployeeDto getEmpById(Long id) {
        Employee foundEmp = employeeRep.findById(Math.toIntExact(id))
                .orElseThrow(() -> new RuntimeException("Employee not found with id : "+ id));
        return EmployeeMapper.mapToEmployeeDto(foundEmp);
    }

    public List<EmployeeDto> getAllEmps() {
        List<Employee> employees = employeeRep.findAll();
        List<EmployeeDto> employeeDtos = employees.stream().map((employee) -> EmployeeMapper.mapToEmployeeDto(employee)).collect(Collectors.toUnmodifiableList());
        return employeeDtos;
    }

    public EmployeeDto updateEmp(Long EmpId,EmployeeDto employeeDto) {
        Employee foundEmp = employeeRep.findById(Math.toIntExact(EmpId))
                .orElseThrow(() -> new RuntimeException("Employee not found"));

        foundEmp.setFirstName(employeeDto.getFirstName());
        foundEmp.setLastName(employeeDto.getLastName());
        foundEmp.setEmail(employeeDto.getEmail());

        Employee updatedEmp = employeeRep.save(foundEmp);
        return EmployeeMapper.mapToEmployeeDto(updatedEmp);

    }

    public void deleteEmp(Long employeeId) {
        Employee foundEmp = employeeRep.findById(Math.toIntExact(employeeId))
                .orElseThrow(() -> new RuntimeException("Employee not found"));

        employeeRep.delete(foundEmp);
    }
}
