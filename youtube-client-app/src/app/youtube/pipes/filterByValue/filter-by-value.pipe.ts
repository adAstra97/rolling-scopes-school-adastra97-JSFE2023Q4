import { Pipe, PipeTransform } from '@angular/core';

import { ICardItem } from '../../../shared/models/card-item.model';

@Pipe({
  name: 'filterByValue',
  standalone: false,
})
export class FilterByValuePipe implements PipeTransform {
  transform(searchResults: ICardItem[], filterValue: string): ICardItem[] {
    if (!searchResults.length || !filterValue) return searchResults;

    return searchResults.filter(item =>
      item.snippet.title.toLowerCase().includes(filterValue.toLowerCase())
    );
  }
}
