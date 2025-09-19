



import { Injectable } from '@angular/core';
import { from } from 'rxjs';
import { translateTextUseCase } from '../use-case/translate.use-case';

@Injectable({providedIn: 'root'})
export class TranslateService {
 translateText(prompt: string, lang: string) {
    return from(translateTextUseCase(prompt, lang));
  }
}
