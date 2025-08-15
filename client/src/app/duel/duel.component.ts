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

  attributeWinners: { [key: string]: "player1" | "player2" | "tie" } = {};

  userOneData: any = null;
  userTwoData: any = null;

  // For error handling
  errorMessage: string = "";
  errorTips: string = "";
  hasError: boolean = false;

  constructor(private userService: UserService) { }

  ngOnInit(): void {
  }

  receiveUsernameOne(valueEmitted: string) {
    this.usernameOne = valueEmitted;
  }

  receiveUsernameTwo(valueEmitted: string) {
    this.usernameTwo = valueEmitted;
  }

  showProfiles: boolean = false;
  showWinner1: boolean = false;
  showWinner2: boolean = false;

  onSubmit() {
    // Clear previous errors, profile cards, and winners
    this.clearError(); 
    this.showProfiles = false;
    this.showWinner1 = false;
    this.showWinner2 = false;

    this.submittedUsernameOne = this.usernameOne;
    this.submittedUsernameTwo = this.usernameTwo;

    //document.getElementById('winner1')?.setAttribute('hidden', '');
    //document.getElementById('winner2')?.setAttribute('hidden', '');

    this.getUserData();
  }

  private async getUserData(): Promise<void> {
    try {
      this.userService.duelUsers(this.usernameOne, this.usernameTwo).then((users: any) => {
        this.userOneData = users[0];
        this.userTwoData = users[1];

        this.showProfiles = true;

        this.determineAndDisplayWinner();
      }).catch((error: any) => {
        this.handleError(error);
      });
    } catch (error) {
      this.handleError(error);
    }
  }

  private handleError(error: any): void {
    console.error("Error getting user data:", error);

    if (error && error.error && error.tips) {
      this.errorMessage = error.error;
      this.errorTips = error.tips;
    } else if (error && error.message) {
      this.errorMessage = error.message;
      this.errorTips = "Please check the usernames and try again.";
    } else {
      this.errorMessage = "An unexpected error occurred.";
      this.errorTips = "Please try again or contact support if the problem persists.";
    }

    this.hasError = true;
  }

  private clearError(): void {
    this.hasError = false;
    this.errorMessage = "";
    this.errorTips = "";
  }

  determineAndDisplayWinner() {
    // Reset everything first
    this.attributeWinners = {};
    this.showWinner1 = false;
    this.showWinner2 = false;

    let user1Score = 0;
    let user2Score = 0;

    // More followers & higher follower to following ratio = higher score
    // +1s to account for accounts with 0 followers and/or following
    user1Score += ((this.userOneData.followers + 1) / (this.userOneData.following + 1)) * 1000;
    user2Score += ((this.userTwoData.followers + 1) / (this.userTwoData.following + 1)) * 1000;

    user1Score += this.userOneData["highest-starred"] * 30;
    user2Score += this.userTwoData["highest-starred"] * 30;

    user1Score += this.userOneData["perfect-repos"] * 50;
    user2Score += this.userTwoData["perfect-repos"] * 50;

    user1Score += this.userOneData["public-repos"] * 20;
    user2Score += this.userTwoData["public-repos"] * 20;

    user1Score += this.userOneData["total-stars"] * 100;
    user2Score += this.userTwoData["total-stars"] * 100;

    // Displays winner and differences in their data
    this.compareAttributes();
    if(user1Score > user2Score) {
      this.showWinner1 = true;
    } else {
      this.showWinner2 = true;
    }
  }

  private compareAttributes(): void {
    const attributes = ["totalStars", "highestStars", "publicRepos", "perfectRepos", "followers", "following"];

    attributes.forEach(attr => {
      let value1, value2;

      switch (attr) {
        case "totalStars":
          value1 = this.userOneData["total-stars"];
          value2 = this.userTwoData["total-stars"];
          break;
        case "highestStars":
          value1 = this.userOneData["highest-starred"];
          value2 = this.userTwoData["highest-starred"];
          break;
        case "publicRepos":
          value1 = this.userOneData["public-repos"];
          value2 = this.userTwoData["public-repos"];
          break;
        case "perfectRepos":
          value1 = this.userOneData["perfect-repos"];
          value2 = this.userTwoData["perfect-repos"];
          break;
        default:
          value1 = this.userOneData[attr];
          value2 = this.userTwoData[attr];
      }

      if(value1 > value2) {
        this.attributeWinners[attr] = 'player1';
      } else if(value2 > value1) {
        this.attributeWinners[attr] = 'player2';
      } else{
        this.attributeWinners[attr] = 'tie';
      }
    })
  }

  getAttributeClass(attribute: string, player: "player1" | "player2"): string {
    const winner = this.attributeWinners[attribute];

    if(winner === player) {
      return "attribute-winner";
    } else if(winner == "tie") {
      return "attribute-tie";
    } else {
      return "attribute-loser";
    }
  }
}
