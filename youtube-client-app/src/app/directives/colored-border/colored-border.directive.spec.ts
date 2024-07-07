import { Renderer2 } from '@angular/core';

import { ColoredBorderDirective } from './colored-border.directive';

describe('ColoredBorderDirective', () => {
  it('should create an instance', () => {
    const elRefMock = { nativeElement: document.createElement('div') };
    const rendererMock = {} as Renderer2;
    const directive = new ColoredBorderDirective(elRefMock, rendererMock);
    expect(directive).toBeTruthy();
  });
});
