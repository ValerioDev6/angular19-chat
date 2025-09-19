import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { OpenAiService } from '@core/services';
import { ChatMessageComponent, MyMessageComponent, TextMessageBoxComponent, TypingLoaderComponent } from '@shared/components';
import { Message } from '@shared/interfaces';

@Component({
  selector: 'app-assistant-page',
   imports: [
    CommonModule,
    ReactiveFormsModule,
    ChatMessageComponent,
    MyMessageComponent,
    TypingLoaderComponent,
    TextMessageBoxComponent,
  ],
  templateUrl: './assistant-page.component.html',
  styleUrl: './assistant-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class AssistantPageComponent implements OnInit{

  public messages = signal<Message[]>([]);
  public isLoading = signal(false);
  public openAiService = inject(OpenAiService);

  public threadId = signal<string|undefined>(undefined);

  ngOnInit(): void {
    this.openAiService.createThread()
      .subscribe( id => {
          this.threadId.set( id );
      });

  }


  handleMessage(question: string) {

    this.isLoading.set(true);
    this.messages.update( prev => [...prev, { text: question, isGpt: false }] );

    this.openAiService.postQuestion( this.threadId()!, question )
      .subscribe( replies => {

        this.isLoading.set(false);

        for (const reply of replies) {
          for (const message of reply.content ) {

            this.messages.update( prev => [
              ...prev,
              {
                text: message,
                isGpt: reply.role === 'assistant'
              }
            ]);

          }
        }



      })

  }
}
