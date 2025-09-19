
import { Injectable } from '@angular/core';
import { createThreadUseCase } from '@core/use-cases/assistant/create-thread.use-case';
import { postQuestionUseCase } from '@core/use-cases/assistant/post-question.use-case';
import { audioToTextUseCase } from '@core/use-cases/audios/audio-to-text.use-case';
import { textToAudioUseCase } from '@core/use-cases/audios/text-to-audio.use-case';
import { imageGenerationUseCase } from '@core/use-cases/image-generation/image-generation.use-case';
import { imageVariationUseCase } from '@core/use-cases/image-generation/image-variation.use-case';
import { from, Observable, of, tap } from 'rxjs';

@Injectable({providedIn: 'root'})
export class OpenAiService {
   textToAudio(prompt: string, voice: string) {
    return from(textToAudioUseCase(prompt, voice));
  }

  audioToText(file: File, prompt?: string) {
    return from(audioToTextUseCase(file, prompt));
  }

  imageGeneration(prompt: string, originalImage?: string, maskImage?: string) {
    return from(imageGenerationUseCase(prompt, originalImage, maskImage));
  }

  imageVariation(originalImage: string) {
    return from(imageVariationUseCase(originalImage));
  }

  createThread(): Observable<string> {
    if (localStorage.getItem('thread')) {
      return of(localStorage.getItem('thread')!);
    }

    return from(createThreadUseCase()).pipe(
      tap((thread) => {
        localStorage.setItem('thread', thread);
      })
    );
  }

  postQuestion(threadId: string, question: string) {
    return from(postQuestionUseCase(threadId, question));
  }

}
