import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { StudentDashComponent } from './shared/component/student-dash/student-dash.component';
import { StudentlistComponent } from './shared/component/studentlist/studentlist.component';
import { StudentformComponent } from './shared/component/studentform/studentform.component';
import { FormsModule } from '@angular/forms';
import {MatButtonModule} from '@angular/material/button';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import {MatDialogModule} from '@angular/material/dialog';
import { ConformComponent } from './shared/component/conform/conform.component';

@NgModule({
  declarations: [
    AppComponent,
    StudentDashComponent,
    StudentlistComponent,
    StudentformComponent,
    ConformComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    FormsModule,
    MatButtonModule,
    MatSnackBarModule,
    MatDialogModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
