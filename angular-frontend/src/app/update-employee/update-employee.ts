import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { EmployeeService } from '../employee-service';
import { Employee } from '../employee';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-update-employee',
  standalone: false,
  templateUrl: './update-employee.html',
  styleUrl: './update-employee.css',
})
export class UpdateEmployee implements OnInit {

  id: number = 0;
  employee: Employee = new Employee();
  constructor(private employeeService: EmployeeService,
    private route: ActivatedRoute,
    private cd: ChangeDetectorRef,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.id = this.route.snapshot.params['id'];
    console.log("目前員工 ID:", this.id);

    this.employeeService.getEmployeeById(this.id).subscribe( data => {
      this.employee = data;
      this.cd.detectChanges();
    }, error => console.log(error));
  }

  onSubmit() {
    this.employeeService.updateEmployee(this.id, this.employee).subscribe( data => {
      this.goToEmployeeList();
    }, error => console.log(error));
    console.log("提交修改");
  }

  goToEmployeeList(){
    this.router.navigate([`/employees`]);
  }
}
