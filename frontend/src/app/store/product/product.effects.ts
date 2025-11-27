import { inject, Injectable } from "@angular/core";
import { CommonService } from "../../core/services/common.service";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import * as ProductActions from './product.action';
import { catchError, map, Observable, of, switchMap } from "rxjs";
import { Action } from "@ngrx/store";

@Injectable()
export class ProductEffects {
  private api = inject(CommonService);
  private actions$ = inject(Actions);

  loadProducts$ = createEffect((): Observable<Action> =>
    this.actions$.pipe(
      ofType(ProductActions.loadProducts),
      switchMap(() =>
        this.api.getProducts().pipe(
          map((res:any) =>
            ProductActions.loadProductsSuccess({ Products: res })
          ),
          catchError((err: { message: string }) =>
            of(ProductActions.loadFailure({ error: 'something went wrong' }))
          )
        )
      )
    )
  );
}