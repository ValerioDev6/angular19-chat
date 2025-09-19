import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from "@angular/forms";
import { OpenAiService } from '@core/services';
import { ChatMessageComponent, MyMessageComponent, TypingLoaderComponent } from '@shared/components';
import { TextMessageBoxComponent } from "@shared/components/text-boxes/text-message-box/text-message-box.component";
import { Message } from '@shared/interfaces';

@Component({
  selector: 'app-chat-template',
  imports: [ChatMessageComponent, MyMessageComponent, ReactiveFormsModule, TypingLoaderComponent, TextMessageBoxComponent],
  templateUrl: './chat-template.component.html',
  styles: ``,
  changeDetection: ChangeDetectionStrategy.OnPush,

})
export class ChatTemplateComponent {
  public messages = signal<Message[]>([]);
  public isLoading = signal(false);
  public openAiService = inject( OpenAiService );



  handleMessage( prompt: string ) {

    console.log({ prompt });

  }
}
