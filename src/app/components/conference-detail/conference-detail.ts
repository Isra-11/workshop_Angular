import { Component } from '@angular/core';
import { input } from '@angular/core';
import { Conference } from '../models/conference';
import { DatePipe } from '@angular/common';
@Component({
  selector: 'app-conference-detail',
  imports: [DatePipe],
  templateUrl: './conference-detail.html',
  styleUrl: './conference-detail.css',
})
export class ConferenceDetail {
  // msgPere=input<string>();

  receivedConf= input<Conference>();

}
