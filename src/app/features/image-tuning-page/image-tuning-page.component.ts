import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { OpenAiService } from '@core/services';
import { ChatMessageComponent, MyMessageComponent, TextMessageBoxComponent, TypingLoaderComponent } from '@shared/components';
import { GptMessageEditableImageComponent } from '@shared/components/chat-bubbles/gpt-message-editable-image/gpt-message-editable-image.component';
import { Message } from '@shared/interfaces';

@Component({
  selector: 'app-image-tuning-page',
imports: [
    CommonModule,
    ReactiveFormsModule,
    ChatMessageComponent,
    MyMessageComponent,
    TypingLoaderComponent,
    TextMessageBoxComponent,
    GptMessageEditableImageComponent,
  ],
  templateUrl: './image-tuning-page.component.html',
  styles: ``,
   changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class ImageTuningPageComponent {

public messages = signal<Message[]>([
    // {
    //   isGpt: true,
    //   text: 'Dummy image',
    //   imageInfo: {
    //     alt: 'Dummy image',
    //     url: 'http://localhost:3000/gpt/image-generation/1704913325999.png'
    //   }
    // }
  ]);
  public isLoading = signal(false);
  public openAiService = inject(OpenAiService);

  public originalImage = signal<string|undefined>(undefined);
  public maksImage = signal<string|undefined>(undefined);



  handleMessage(prompt: string) {

    this.isLoading.set(true);
    this.messages.update( prev => [...prev, { isGpt:false, text: prompt }]  );

    this.openAiService.imageGeneration(prompt, this.originalImage(), this.maksImage() )
      .subscribe( resp => {
        this.isLoading.set(false);
        if ( !resp ) return;

        this.messages.update(prev => [
          ...prev,
          {
            isGpt: true,
            text: resp.alt,
            imageInfo: resp,
          }
        ]);


      })
  }

  handleImageChange(newImage: string, originalImage: string ) {
    this.originalImage.set( originalImage );
    this.maksImage.set(newImage);
  }


  generateVariation() {
    if ( !this.originalImage() )return;

    this.isLoading.set(true);

    this.openAiService.imageVariation( this.originalImage()! )
      .subscribe( resp => {
        this.isLoading.set(false);
        if ( !resp ) return;

        this.messages.update( prev => [
          ...prev,
          {
            isGpt: true,
            text: resp.alt,
            imageInfo: resp
          }
        ]);


      })


  }

}
