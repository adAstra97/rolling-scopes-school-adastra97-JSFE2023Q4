import { ComponentFixture, TestBed } from '@angular/core/testing';

import { mockCard } from '../../mocks/mock-card';
import { SharedModule } from '../../shared.module';
import { StatisticsComponent } from './statistics.component';

describe('StatisticsComponent', () => {
  let component: StatisticsComponent;
  let fixture: ComponentFixture<StatisticsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SharedModule],
      declarations: [StatisticsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(StatisticsComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display statistics correctly', () => {
    component.item = mockCard;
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
    ).toContain('');
    expect(
      statisticsBlock.querySelector('.comments-count')?.textContent
    ).toContain('30');
  });
});
