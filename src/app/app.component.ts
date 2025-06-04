import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { NavBarComponent } from './Shared/Components/nav-bar/nav-bar.component';
import { FooterComponent } from './Shared/Components/footer/footer.component';
import { ViewportScroller } from '@angular/common';
import { filter } from 'rxjs/operators';
import { Router, NavigationEnd} from '@angular/router';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavBarComponent, FooterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
constructor(
  private router: Router,
  private viewportScroller: ViewportScroller
) {
  this.router.events.pipe(
    filter(event => event instanceof NavigationEnd)
  ).subscribe(() => {
    // Scroll al top (0, 0) o ajusta el segundo valor según necesites
    this.viewportScroller.scrollToPosition([0, 100]); // 100px desde arriba
  });
}
  title = 'ExpotiFlix';

}
