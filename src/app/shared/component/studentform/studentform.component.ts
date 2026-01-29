import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { studentService } from '../../services/student.service';
import { uuidService } from '../../services/uuid.service';
import { Istudent } from '../../models/student';

@Component({
  selector: 'app-studentform',
  templateUrl: './studentform.component.html',
  styleUrls: ['./studentform.component.scss']
})
export class StudentformComponent implements OnInit {
@ViewChild('stduentform')stduentform!:NgForm
@Output()emitNewStd:EventEmitter<Istudent>=new EventEmitter<Istudent>()
iseditmode:boolean=false
editobj!:Istudent
  constructor( private StdService:studentService,
    private uuid:uuidService
  ) { }

  ngOnInit(): void {

    this.StdService.editObj$.subscribe(data=>{
      this.stduentform.form.patchValue(data)
      this.iseditmode=true
      this.editobj=data
    })
  }


  addStudent(){
    if(this.stduentform.valid){
      let obj={
        ...this.stduentform.value,
        id:this.uuid.uuid()
      }
    this.stduentform.reset()
    this.emitNewStd.emit(obj)
      
    }
  }
  onupdate(){

if(this.stduentform.valid){
  let obj={...this.stduentform.value,
    id:this.editobj.id
  }
  this.stduentform.reset()
  this.iseditmode=false
  this.StdService.onupdate(obj)
}
  }

}
