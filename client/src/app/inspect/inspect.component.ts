import { Component, Input, OnInit } from '@angular/core';
//import { UserService } from 'src/user.service';

@Component({
  selector: 'app-inspect',
  templateUrl: './inspect.component.html',
  styleUrls: ['./inspect.component.css']
})
export class InspectComponent implements OnInit {

  username: string = "";
  submittedUsername: string = "";

  constructor() { }

  ngOnInit(): void {
  }

  receiveUsername(valueEmitted: string) {
    this.username = valueEmitted;
  }

  onSubmit() {
    this.submittedUsername = this.username;
    if(this.username) {
      document.getElementById('profile-card')?.removeAttribute('hidden');
    }
  }
}
