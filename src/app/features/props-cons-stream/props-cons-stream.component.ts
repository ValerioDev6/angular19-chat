import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ChatMessageComponent, MyMessageComponent, TextMessageBoxComponent, TypingLoaderComponent } from '@shared/components';
import { Message } from '@shared/interfaces';
import { ProsConsStreamService } from './services/pros-cons-stream.service';

@Component({
  selector: 'app-props-cons-stream',
 imports: [
    CommonModule,
    ReactiveFormsModule,
    ChatMessageComponent,
    MyMessageComponent,
    TypingLoaderComponent,
    TextMessageBoxComponent,
  ],
  templateUrl: './props-cons-stream.component.html',
  styles: ``,
    changeDetection: ChangeDetectionStrategy.OnPush,

})
export default class PropsConsStreamComponent {



  public messages = signal<Message[]>([]);
  public isLoading = signal(false);
  public openAiService = inject( ProsConsStreamService );

  public abortSignal = new AbortController();

  async handleMessage( prompt: string ) {

    this.abortSignal.abort();
    this.abortSignal = new AbortController();

    this.messages.update( prev => [
      ...prev,
      {
        isGpt: false,
        text: prompt
      },
      {
        isGpt: true,
        text: '...'
      }
    ]);


    this.isLoading.set(true);
    const stream = this.openAiService.prosConsStreamDiscusser(prompt, this.abortSignal.signal);
    this.isLoading.set(false);

    for await (const text of stream) {
      this.handleStreamResponse(text);
    }

  }


  handleStreamResponse( message: string ) {

    this.messages().pop();
    const messages = this.messages();

    this.messages.set([ ...messages, { isGpt: true, text: message } ]);

  }
}
