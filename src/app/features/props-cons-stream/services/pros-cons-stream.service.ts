




import { Injectable } from '@angular/core';
import { prosConsStreamUseCase } from '../use-case/pros-cons-stream.use-case';

@Injectable({providedIn: 'root'})
export class ProsConsStreamService {
  prosConsStreamDiscusser( prompt: string, abortSignal: AbortSignal ) {
    return prosConsStreamUseCase(prompt, abortSignal );
  }

}
