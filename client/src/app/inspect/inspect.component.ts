import { Component, Input, OnInit } from '@angular/core';
import { UserService } from 'src/user.service';

@Component({
  selector: 'app-inspect',
  templateUrl: './inspect.component.html',
  styleUrls: ['./inspect.component.css']
})
export class InspectComponent implements OnInit {

  username: string = "";
  submittedUsername: string = "";

  // For handling errors
  errorMessage: string = "";
  errorTips: string = "";
  hasError: boolean = false;

  constructor(private userService: UserService) { }

  ngOnInit(): void {
  }

  receiveUsername(valueEmitted: string) {
    this.username = valueEmitted;
  }

  onSubmit() {
    // Clear previous errors and profile card
    this.clearError();
    document.getElementById('profile-card')?.setAttribute('hidden', '');

    this.submittedUsername = this.username;

    this.getUserData();
  }

  private async getUserData(): Promise<void> {
    try {
      this.userService.inspectUser(this.username).then((user: any) => {
        document.getElementById('profile-card')?.removeAttribute('hidden');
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
      this.errorTips = "Please check the username and try again.";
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
}
