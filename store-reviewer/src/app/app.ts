import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SearchBar } from "./search-bar/search-bar";
import { LoginRegister } from "./login-register/login-register";
import { SearchList } from "./search-list/search-list";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SearchBar, LoginRegister, SearchList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('store-reviewer');
}
