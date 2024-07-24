import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
} from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';

@Injectable()
export class ApiInterceptor implements HttpInterceptor {
  intercept(
    request: HttpRequest<string>,
    next: HttpHandler
  ): Observable<HttpEvent<string>> {
    const modifiedRequest = this.modifyRequest(request);
    return next.handle(modifiedRequest);
  }

  private modifyRequest(request: HttpRequest<string>): HttpRequest<string> {
    if (request.url.startsWith('search')) {
      return this.modifySearchRequest(request);
    }

    if (request.url.startsWith('videos')) {
      return this.modifyVideosRequest(request);
    }

    return request;
  }

  private modifySearchRequest(
    request: HttpRequest<string>
  ): HttpRequest<string> {
    const searchParams = request.params
      .set('type', 'video')
      .set('part', 'snippet')
      .set('maxResults', '20');

    return request.clone({
      url: `${environment.API_URL}/${request.url}?key=${environment.API_KEY}`,
      params: searchParams,
    });
  }

  private modifyVideosRequest(
    request: HttpRequest<string>
  ): HttpRequest<string> {
    const videosParams = request.params.set('part', 'snippet,statistics');

    return request.clone({
      url: `${environment.API_URL}/${request.url}?key=${environment.API_KEY}`,
      params: videosParams,
    });
  }
}
