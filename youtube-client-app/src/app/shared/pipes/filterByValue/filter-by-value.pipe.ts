import { Pipe, PipeTransform } from '@angular/core';

import { ISearchItem } from '../../../youtube/models/search-item.model';

@Pipe({
  name: 'filterByValue',
  standalone: false,
})
export class FilterByValuePipe implements PipeTransform {
  // eslint-disable-next-line class-methods-use-this
  transform(searchResults: ISearchItem[], filterValue: string): ISearchItem[] {
    if (!searchResults.length || !filterValue) return searchResults;

    return searchResults.filter(item =>
      item.snippet.title.toLowerCase().includes(filterValue.toLowerCase())
    );
  }
}
