import { Pipe, PipeTransform } from '@angular/core';

import { ISearchItem } from '../../../shared/models/search-item.model';

@Pipe({
  name: 'filterByValue',
  standalone: false,
})
export class FilterByValuePipe implements PipeTransform {
  transform(searchResults: ISearchItem[], filterValue: string): ISearchItem[] {
    if (!searchResults.length || !filterValue) return searchResults;

    return searchResults.filter(item =>
      item.snippet.title.toLowerCase().includes(filterValue.toLowerCase())
    );
  }
}
