import { Pipe, PipeTransform } from '@angular/core';

import { ISearchItem } from '../../components/search/search-item.model';

@Pipe({
  name: 'sortBy',
  standalone: true,
})
export class SortByPipe implements PipeTransform {
  // eslint-disable-next-line class-methods-use-this
  transform(
    searchResults: ISearchItem[],
    field: string,
    order: 'asc' | 'desc'
  ): ISearchItem[] {
    if (!searchResults.length || !field) {
      return searchResults;
    }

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
