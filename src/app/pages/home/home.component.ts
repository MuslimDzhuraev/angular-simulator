import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HeroComponent } from '../../hero/hero.component';
import { AboutComponent } from '../../about/about.component';
import { ProgramsComponent } from '../../programs/programs.component';
import { DestinationsComponent } from '../../destinations/destinations.component';
import { BlogComponent } from '../../blog/blog.component';
import { GalleryComponent } from '../../gallery/gallery.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    FormsModule,
    HeroComponent,
    AboutComponent,
    ProgramsComponent,
    DestinationsComponent,
    BlogComponent,
    GalleryComponent,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements OnInit {
  public isLoading: boolean = true;
  public liveText: string = '';

  public ngOnInit(): void {
    setTimeout(() => {
      this.isLoading = false;
    }, 2000);
  }
}
