import { Injectable } from "@angular/core";
import { Istudent } from "../models/student";
import { students } from "../const/student";
import { Observable, Subject } from "rxjs";
import { SnackBarService } from "./snackbar";

@Injectable({
    providedIn:'root'
})
export class studentService{
private editUser:Subject<Istudent>=new Subject<Istudent>()
editObj$:Observable<Istudent>=this.editUser.asObservable()
StdArr:Array<Istudent>=students

    constructor( private snackBar:SnackBarService){}


    onAddStd(obj:string){
        this.StdArr
    
    }
    onRemove(id:string){
        let getindex=this.StdArr.findIndex(a=>a.id===id)
        let student =this.StdArr.splice(getindex,1)
        this.snackBar.success(`student is removed successfully with Id ${id}`)
        return student[0]
    }
    onedit(obj:Istudent){
        this.editUser.next(obj)
    }
    onupdate(obj:Istudent){
        let getindex=this.StdArr.findIndex(a=>a.id===obj.id)
        this.StdArr[getindex]=obj
        this.snackBar.success(`student data is updated successfully !!!`)
    }


}