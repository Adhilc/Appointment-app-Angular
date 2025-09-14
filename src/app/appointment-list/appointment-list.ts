import { Component, OnInit } from '@angular/core';
import { Appointment } from '../models/appointment';
import { FormsModule } from '@angular/forms';
import { CommonModule, DatePipe } from '@angular/common';

@Component({
  selector: 'appointment-list',
  imports: [FormsModule,DatePipe,CommonModule],
  templateUrl: './appointment-list.html',
  styleUrl: './appointment-list.css'
})
export class AppointmentList implements OnInit {
  

  newTitle:string='';
  newDate:Date=new Date();

  appointments: Appointment[]=[];

  constructor() { 
    console.log('AppointmentList component created');
  }

  ngOnInit(): void {
    console.log('AppointmentList component initialized');
    const savedAppointment = localStorage.getItem('appointments');
    this.appointments = savedAppointment ? JSON.parse(savedAppointment) : [];
  }


  addAppointment():void{
    if(this.newTitle.trim().length && this.newDate){
      let newAppointment: Appointment = {
        id: Date.now(),
        title: this.newTitle,
        date: this.newDate
      };
      this.appointments.push(newAppointment);
      this.newTitle='';
      this.newDate=new Date();
      localStorage.setItem('appointments', JSON.stringify(this.appointments));
  }
}

  deleteAppointment(id:number):void{
    this.appointments=this.appointments.filter((appointment)=>appointment.id!==id);
    localStorage.setItem('appointments', JSON.stringify(this.appointments));

  }
}
