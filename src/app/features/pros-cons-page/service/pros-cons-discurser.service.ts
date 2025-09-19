import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { from } from "rxjs";
import { orthographyUseCase } from '../use-cases/orthography.use-case';

@Injectable({providedIn: 'root'})
export class ProsConsDiscuserService {
  constructor( private readonly _http : HttpClient) { }

  prosConsDiscuser(promp:string) {
    return from( orthographyUseCase(promp))
  }

}
