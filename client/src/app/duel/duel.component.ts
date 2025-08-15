import { Component, OnInit } from '@angular/core';
import { UserService } from 'src/user.service';

@Component({
  selector: 'app-duel',
  templateUrl: './duel.component.html',
  styleUrls: ['./duel.component.css']
})
export class DuelComponent implements OnInit {
  usernameOne: string = ""
  usernameTwo: string = ""
  submittedUsernameOne: string = ""
  submittedUsernameTwo: string = ""

  constructor(private userService: UserService) { }

  ngOnInit(): void {
  }

  receiveUsernameOne(valueEmitted: string) {
    this.usernameOne = valueEmitted;
  }

  receiveUsernameTwo(valueEmitted: string) {
    this.usernameTwo = valueEmitted;
  }

  onSubmit() {
    this.submittedUsernameOne = this.usernameOne;
    this.submittedUsernameTwo = this.usernameTwo;

    // Show profile cards
    if(this.usernameOne && this.usernameOne) {
      document.getElementById('profile-card1')?.removeAttribute('hidden');
      document.getElementById('profile-card2')?.removeAttribute('hidden');
    }

    // Determine and show the winner
    this.determineWinner()
  }

  determineWinner() {
    this.userService.duelUsers(this.usernameOne, this.usernameTwo).then( (users: any) => {
      let user1Score = 0;
      let user2Score = 0;

      // More followers & higher follower to following ratio = higher score
      // +1s to account for accounts with 0 followers and/or following
      user1Score += ((users[0].followers + 1) / (users[0].following + 1)) * 1000;
      user2Score += ((users[1].followers + 1) / (users[1].following + 1)) * 1000;

      user1Score += users[0].highestStars * 30;
      user2Score += users[1].highestStars * 30;

      user1Score += users[0].perfectRepos * 50;
      user2Score += users[1].perfectRepos * 50;

      user1Score += users[0].publicRepos * 20;
      user2Score += users[1].publicRepos * 20;

      user1Score += users[0].totalStars * 100;
      user2Score += users[1].totalStars * 100;

      return user1Score > user2Score ? users[0].username : users[1].username;
    }).then( winner => { 
      console.log(`${winner} wins!`);
    })

  }
}
