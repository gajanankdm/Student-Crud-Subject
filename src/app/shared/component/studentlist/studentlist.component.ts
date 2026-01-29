import { Component, Input, OnInit } from '@angular/core';
import { Istudent } from '../../models/student';
import { studentService } from '../../services/student.service';
import { MatDialog, MatDialogConfig, MatDialogRef } from '@angular/material/dialog';
import { last } from 'rxjs';
import { ConformComponent } from '../conform/conform.component';

@Component({
  selector: 'app-studentlist',
  templateUrl: './studentlist.component.html',
  styleUrls: ['./studentlist.component.scss']
})
export class StudentlistComponent implements OnInit {
@Input()getdata!:Array<Istudent>
  constructor( private StdService:studentService,
    private matdialog:MatDialog
  ) { }

  ngOnInit(): void {
  }

  onremovestd(id:string){
  
    let config= new MatDialogConfig()

    config.disableClose=true
    config.data=`are you sure you want remove stduent with id ${id}`
    let matdialogref=this.matdialog.open(ConformComponent,config)
    matdialogref.afterClosed().subscribe(flag =>{
      if(flag==true){
  this.StdService.onRemove(id)

      }
    })
  }
  tracById(index:number,student:Istudent){
    return student.id
  }



  onedit(obj:Istudent){
    this.StdService.onedit(obj)
  }

}
