import { Component, Inject, inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-conform',
  templateUrl: './conform.component.html',
  styleUrls: ['./conform.component.scss']
})
export class ConformComponent implements OnInit {
msg!:string
  constructor( private matdialogref:MatDialogRef<ConformComponent>,
    @Inject(MAT_DIALOG_DATA)getmsg:string
  ) { 
    this.msg=getmsg
  }

  ngOnInit(): void {
  }
  close(flag:boolean){
    this.matdialogref.close(flag)

  }

}
