import { Component } from '@angular/core';
import { Appointment } from '../models/appointment';
import { OnInit } from '@angular/core';

@Component({
  selector: 'app-appointment-list',
  templateUrl: './appointment-list.component.html',
  styleUrls: ['./appointment-list.component.css']
})
export class AppointmentListComponent implements OnInit{

  ngOnInit(): void {
    let savedAppointments = localStorage.getItem("appointments")
    this.appointments = savedAppointments ? JSON.parse(savedAppointments) : []
  }

  NewAppointmentTitle: string ="";
  NewAppointmentDate: Date = new Date();
  appointments: Appointment[] = []

  addAppointment(){
    if(this.NewAppointmentTitle.trim().length && this.NewAppointmentDate){
      let newAppointment: Appointment = {
        id: 1,
        title: this.NewAppointmentTitle,
        date: this.NewAppointmentDate
      }

      this.appointments.push(newAppointment)

      this.NewAppointmentTitle = "";
      this.NewAppointmentDate = new Date();

      localStorage.setItem("appointments", JSON.stringify(this.appointments))
    }
  }

  deleteAppointment(index: number){
    this.appointments.splice(index, 1)
    localStorage.setItem("appointments", JSON.stringify(this.appointments))
  }
}
