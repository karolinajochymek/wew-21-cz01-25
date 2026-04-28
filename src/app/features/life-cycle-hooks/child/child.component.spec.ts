import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChildComponent } from './child.component';

describe('ChildComponent', () => {
  let fixture: ComponentFixture<ChildComponent>;
  let component: ChildComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChildComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ChildComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize word input signal with empty string default', () => {
    expect(component.word()).toBe('');
  });

  it('should reflect updated word when input is set', () => {
    fixture.componentRef.setInput('word', 'hello');
    expect(component.word()).toBe('hello');
  });
});
