import { Component, inject } from '@angular/core';
import { Http } from '../../services/http';
import { IDepartment } from '../../types/department';
import {MatButtonModule} from '@angular/material/button';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-departments',
  imports: [MatButtonModule,MatInputModule,MatFormFieldModule,FormsModule],
  templateUrl: './departments.html',
  styleUrl: './departments.scss',
})
export class Departments {


  httpService=inject(Http);
  departments:IDepartment[]=[];
  isFormOpen=false;
  ngOnInit(){
    this.getLatestData();
    }
    getLatestData(){
      this.httpService.getDepartments().subscribe((result)=>{
     this.departments=result;
    });
  }
departmentName!:string;
addDepartment(){
  console.log(this.departmentName);
  this.httpService.addDepartment(this.departmentName).subscribe(()=>{
    alert("Records Added Successfully");
    this.isFormOpen=false;
    this.getLatestData();
});

}
editId=0;
editDepartment(department:IDepartment){
  this.departmentName=department.name;
  this.isFormOpen=true;
  this.editId=department.id;
}
updateDepartment(){
   this.httpService.updateDepartment(this.editId,this.departmentName).subscribe(()=>{
    alert("Records Added Successfully");
    this.isFormOpen=false;
    this.getLatestData();
    this.editId=0
});
  }
  delete(id: number){
       this.httpService.deleteDepartment(id).subscribe(()=>{
    alert("Records Deleted Successfully");
    this.getLatestData();
  });
}
}

