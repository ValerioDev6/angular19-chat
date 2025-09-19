import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ChatMessageComponent, MyMessageComponent, TextMessageBoxComponent, TypingLoaderComponent } from '@shared/components';
import { Message } from '@shared/interfaces';
import { ProsConsDiscuserService } from './service/pros-cons-discurser.service';
const MESSAGES_COMPONENTS = [
  ChatMessageComponent,
  MyMessageComponent,
  TypingLoaderComponent,
  TextMessageBoxComponent
]

@Component({
  selector: 'app-pros-cons-page',
  imports: [CommonModule, MESSAGES_COMPONENTS],
  templateUrl: './pros-cons-page.component.html',
  styles: ``,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export default class ProsConsPageComponent {

 public messages = signal<Message[]>([ { text: '', isGpt: false } ]);
  public isLoading = signal(false);
  public openAiService = inject( ProsConsDiscuserService );



  handleMessage( prompt: string ) {

    this.isLoading.set(true)
    this.messages.update(( prev) => [
      ...prev,
      {
        isGpt: false,
        text: prompt
      }
    ])
    this.openAiService.prosConsDiscuser(prompt).subscribe({
      next: (resp) => {
        this.isLoading.set(false)
        this.messages.update(( prev) => [
          ...prev,
          {
            isGpt: true,
            text: resp.content,
          }
        ])
      }
    })

  }

}
