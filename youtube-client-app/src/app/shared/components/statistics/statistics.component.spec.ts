import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ICardItem } from '../../models/card-item.model';
import { StatisticsComponent } from './statistics.component';

type MockCardItem = Omit<ICardItem, 'kind' | 'id' | 'snippet'>;

describe('StatisticsComponent', () => {
  let component: StatisticsComponent;
  let fixture: ComponentFixture<StatisticsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [StatisticsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(StatisticsComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display statistics correctly', () => {
    const mockItem: MockCardItem = {
      statistics: {
        viewCount: '100',
        likeCount: '50',
        dislikeCount: '20',
        commentCount: '30',
        favoriteCount: '',
      },
    };
    component.item = mockItem as ICardItem;
    fixture.detectChanges();

    const statisticsBlock = fixture.debugElement.nativeElement;
    expect(
      statisticsBlock.querySelector('.views-count')?.textContent
    ).toContain('100');
    expect(
      statisticsBlock.querySelector('.likes-count')?.textContent
    ).toContain('50');
    expect(
      statisticsBlock.querySelector('.dislikes-count')?.textContent
    ).toContain('20');
    expect(
      statisticsBlock.querySelector('.comments-count')?.textContent
    ).toContain('30');
  });
});
