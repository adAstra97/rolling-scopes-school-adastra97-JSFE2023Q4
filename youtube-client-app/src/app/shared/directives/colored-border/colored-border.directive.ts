import { Directive, ElementRef, Input, OnInit, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appColoredBorderDirective]',
  standalone: false,
})
export class ColoredBorderDirective implements OnInit {
  @Input() public publishedDateString!: string;
  @Input() public styleProp: string = '';
  @Input() public styleValue: string = '';

  constructor(
    private el: ElementRef,
    private renderer: Renderer2
  ) {}

  public ngOnInit(): void {
    const currentDate = new Date();
    const publishedDate = new Date(this.publishedDateString);
    const MILLISECONDS_PER_SECOND = 1000;
    const SECONDS_PER_HOUR = 3600;
    const HOURS_PER_DAY = 24;
    const timeDifference = currentDate.getTime() - publishedDate.getTime();
    const daysDifference = Math.ceil(
      timeDifference /
        (MILLISECONDS_PER_SECOND * SECONDS_PER_HOUR * HOURS_PER_DAY)
    );

    const HALF_YEAR = 180;
    const MONTH = 30;
    const WEEK = 7;

    let styleValue = '';

    switch (true) {
      case daysDifference > HALF_YEAR:
        styleValue = '#EB5757';
        break;
      case daysDifference >= MONTH && daysDifference <= HALF_YEAR:
        styleValue = '#F2C94C';
        break;
      case daysDifference >= WEEK && daysDifference < MONTH:
        styleValue = '#27AE60';
        break;
      default:
        styleValue = '#2f80ed';
        break;
    }

    if (this.styleValue) {
      styleValue = this.styleValue;
    }

    this.renderer.setStyle(this.el.nativeElement, this.styleProp, styleValue);
  }
}
