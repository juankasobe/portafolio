import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PixelRunnerDividerComponent } from './pixel-runner-divider.component';

describe('PixelRunnerDividerComponent', () => {
  let fixture: ComponentFixture<PixelRunnerDividerComponent>;
  let compiled: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PixelRunnerDividerComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PixelRunnerDividerComponent);
    fixture.detectChanges();
    compiled = fixture.nativeElement as HTMLElement;
  });

  it('renders a decorative pixel-art runner track with crisp SVG sprites', () => {
    const divider = compiled.querySelector<HTMLElement>('.pixel-divider');
    const sprite = compiled.querySelector<SVGElement>('.runner-sprite');

    expect(divider?.getAttribute('aria-hidden')).toBe('true');
    expect(sprite?.getAttribute('shape-rendering')).toBe('crispEdges');
    expect(compiled.querySelector('.runner-frame--a')).not.toBeNull();
    expect(compiled.querySelector('.runner-frame--b')).not.toBeNull();
    expect(compiled.querySelectorAll('.pixel-obstacle').length).toBe(2);
    expect(compiled.querySelectorAll('.pixel-collectible').length).toBe(2);
  });

  it('does not introduce headings or focusable elements', () => {
    expect(compiled.querySelectorAll('h1, h2, h3, h4, h5, h6').length).toBe(0);
    expect(compiled.querySelectorAll('a, button, input, select, textarea').length).toBe(0);
  });
});
