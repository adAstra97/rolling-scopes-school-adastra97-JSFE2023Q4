import { Pipe, PipeTransform } from '@angular/core';

import { ICardItem } from '../../../shared/models/card-item.model';

@Pipe({
  name: 'sortBy',
  standalone: false,
})
export class SortByPipe implements PipeTransform {
  transform(
    searchResults: ICardItem[],
    field: string,
    order: 'asc' | 'desc'
  ): ICardItem[] {
    if (!searchResults.length || !field) return searchResults;

    const sortOrder = order === 'asc' ? 1 : -1;
    return searchResults.sort((a, b) => {
      if (field === 'date') {
        const timeDifference =
          new Date(a.snippet.publishedAt).getTime() -
          new Date(b.snippet.publishedAt).getTime();
        return sortOrder * timeDifference;
      }
      const viewsDifference = +a.statistics.viewCount - +b.statistics.viewCount;
      return sortOrder * viewsDifference;
    });
  }
}
