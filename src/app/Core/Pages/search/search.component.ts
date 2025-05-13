import { Component } from '@angular/core';

import { MatCardModule } from '@angular/material/card';
import { MatFormField,MatFormFieldModule } from '@angular/material/form-field';
import { MatInput, MatInputModule } from '@angular/material/input';
import { MatSelectionList } from '@angular/material/list';
import {MatSelectModule} from '@angular/material/select'
@Component({
  selector: 'app-search',
  standalone: true,
  imports: [MatCardModule, MatFormField, MatFormFieldModule,MatInputModule,MatInput,MatSelectionList,MatSelectModule],
  templateUrl: './search.component.html',
  styleUrl: './search.component.scss'
})
export class SearchComponent {

}
