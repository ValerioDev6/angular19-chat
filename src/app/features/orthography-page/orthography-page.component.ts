import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ChatMessageComponent, MyMessageComponent, TextMessageBoxComponent, TypingLoaderComponent } from "@shared/components";
import { GptMessageOrthographyComponent } from '@shared/components/chat-bubbles/gpt-message-orthography/gpt-message-orthography.component';
import { Message } from '@shared/interfaces';
import { OrthographyService } from './service/orthography.service';

const MESSAGES_COMPONENTS = [
  ChatMessageComponent,
  MyMessageComponent,
  TypingLoaderComponent,
  TextMessageBoxComponent,
  GptMessageOrthographyComponent,
]

@Component({
  selector: 'app-orthography-page',
  imports: [CommonModule, MESSAGES_COMPONENTS],
  templateUrl: './orthography-page.component.html',
  styles: ``,
    changeDetection: ChangeDetectionStrategy.OnPush,

})
export  default class OrthographyPageComponent {


  public messages = signal<Message[]>([ { text: 'Hola Mundo', isGpt: false } ]);
  public isLoading = signal(false);
  public openAiService = inject( OrthographyService );



  handleMessage( prompt: string ) {

    this.isLoading.set(true)
    this.messages.update(( prev) => [
      ...prev,
      {
        isGpt: false,
        text: prompt
      }
    ])
    this.openAiService.checkOrthography(prompt).subscribe({
      next: (resp) => {
        this.isLoading.set(false)
        this.messages.update(( prev) => [
          ...prev,
          {
            isGpt: true,
            text: resp.message,
            info: resp
          }
        ])
      }
    })

  }

  // handleMessageWithFile( { prompt, file }: TextMessageEvent ) {

  //   console.log({ prompt, file });

  // }

  // handleMessageWithSelect( event: TextMessageBoxEvent ) {
  //   console.log(event);
  // }
}
