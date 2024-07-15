import { Directive, ElementRef, Input, OnInit, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appColoredBorderDirective]',
  standalone: false,
})
export class ColoredBorderDirective implements OnInit {
  @Input() publishedDateString!: string;

  constructor(
    private el: ElementRef,
    private renderer: Renderer2
  ) {}

  ngOnInit(): void {
    const currentDate = new Date();
    const publishedDate = new Date(this.publishedDateString);
    const timeDifference = currentDate.getTime() - publishedDate.getTime();
    const daysDifference = Math.ceil(timeDifference / (1000 * 3600 * 24));

    const HALF_YEAR = 180;
    const MONTH = 30;
    const WEEK = 7;

    let borderColor = '';

    switch (true) {
      case daysDifference > HALF_YEAR:
        borderColor = '#EB5757';
        break;
      case daysDifference >= MONTH && daysDifference <= HALF_YEAR:
        borderColor = '#F2C94C';
        break;
      case daysDifference >= WEEK && daysDifference < MONTH:
        borderColor = '#27AE60';
        break;
      default:
        borderColor = '#2f80ed;';
        break;
    }

    this.renderer.setStyle(
      this.el.nativeElement,
      'border-bottom',
      `5px solid ${borderColor}`
    );
  }
}
