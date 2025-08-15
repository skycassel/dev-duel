import { Component, OnInit, Input, OnChanges, SimpleChanges } from '@angular/core';
import { UserService } from 'src/user.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit, OnChanges {

  @Input() username: string = "";
  @Input() attributeClasses: { [key: string]: string } = {};

  bio: string = "";
  profilePicSrc: string = "";
  name: string = "";
  location: string = "";
  titles: string = "";
  favLang: string = "";
  totalStars: number = 0;
  highestStars: number = 0;
  publicRepos: number = 0;
  perfectRepos: number = 0;
  followers: number = 0;
  following: number = 0;


  constructor(private userService: UserService) { }

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChanges): void {
    if(changes['username'] && this.username) {
      const user = this.userService.inspectUser(this.username).then((user: any) => {
        this.bio = user.bio;
        this.profilePicSrc = user.avatar_url;
        this.name = user.name;
        this.location = user.location;
        this.titles = user.titles;
        this.favLang = user['favorite-language'];
        this.totalStars = user['total-stars'];
        this.highestStars = user['highest-starred'];
        this.publicRepos = user['public-repos'];
        this.perfectRepos = user['perfect-repos'];
        this.followers = user.followers;
        this.following = user.following;
      });
    }
  }

  getAttributeClass(attribute: string): string {
    return this.attributeClasses[attribute] || '';
  }
}
