import { Component } from '@angular/core';
import { Conference } from '../models/conference';
import { DatePipe, UpperCasePipe, NgClass } from '@angular/common';
import { ConferenceDetail } from '../conference-detail/conference-detail';
import { FormsModule } from '@angular/forms';
import { ConfService } from '../../services/conf-service';
import { inject } from '@angular/core';
@Component({
  selector: 'app-conference-list',
  imports: [DatePipe, UpperCasePipe, NgClass, ConferenceDetail,FormsModule],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
})
export class ConferenceList {

  searchTerm: string = '';
  service=inject(ConfService);
  conferences: Conference[] = this.service.listConfs;

 today = new Date();

  searchConference(title: string): boolean {
    return title.toLowerCase().includes(this.searchTerm.toLowerCase());
  }
  inscrire(conf: Conference): void {
    if (conf.nbParticipants < conf.maxParticipants) {
      conf.nbParticipants++;
    }
  }
  
 //msg1="isra";

 //input output
 selectedConf!:Conference;//type conf or null
 recuperer(c:Conference){
  this.selectedConf=c;
  console.log("conf recuperee",c);
 }
}
