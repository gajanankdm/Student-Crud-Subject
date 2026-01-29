import { Component, OnInit } from '@angular/core';
import { Istudent } from '../../models/student';
import { studentService } from '../../services/student.service';
import { SnackBarService } from '../../services/snackbar';

@Component({
  selector: 'app-student-dash',
  templateUrl: './student-dash.component.html',
  styleUrls: ['./student-dash.component.scss']
})
export class StudentDashComponent implements OnInit {

  StdArr:Array<Istudent>=this.stdService.StdArr
  constructor(private stdService:studentService,
    private snackBar:SnackBarService
   ) { }

  ngOnInit(): void {
  }
  onAdd(obj:Istudent){
    this.StdArr.unshift(obj)
        this.snackBar.success('new student is Added successfully!!!!')
  }

}
