import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Employee } from '../employee';
import { ActivatedRoute } from '@angular/router';
import { EmployeeService } from '../employee-service';

@Component({
  selector: 'app-employee-details',
  standalone: false,
  templateUrl: './employee-details.html',
  styleUrl: './employee-details.css',
})
export class EmployeeDetails implements OnInit {
  id: number = 0;
  employee: Employee = new Employee();
  constructor(
    private route: ActivatedRoute, 
    private employeeService: EmployeeService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.id = this.route.snapshot.params['id'];

    this.employee = new Employee();
    this.employeeService.getEmployeeById(this.id).subscribe( data => {
      this.employee = data;
      console.log("抓取員工資料：", this.employee);
      this.cdr.detectChanges();
    }, error => console.log(error));
  }
}
