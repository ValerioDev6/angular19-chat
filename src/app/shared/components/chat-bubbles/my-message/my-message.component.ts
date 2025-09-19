import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'app-my-message',
  imports: [CommonModule],
  templateUrl: './my-message.component.html',
  styles: ``,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MyMessageComponent {
  @Input({required: true}) text!: string;


}
