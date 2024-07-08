import { Pipe, PipeTransform } from '@angular/core';

import { ISearchItem } from '../../components/search/search-item.model';

@Pipe({
  name: 'filterByValue',
  standalone: true,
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
