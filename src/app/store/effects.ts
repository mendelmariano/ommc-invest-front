import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { forkJoin, of } from 'rxjs';
import { catchError, map, mergeMap } from 'rxjs/operators';
import * as AppActions from './actions';
import { MovementService } from '../core/services/movement.service';
import { PatrimonyService } from '../core/services/patrimony.service';
import { CategoryService } from '../core/services/category.service';

@Injectable()
export class AppEffects {
  loadApp$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AppActions.APP_LOAD),
      mergeMap(() =>
        of({}).pipe(
          map(() => new AppActions.AppLoadSuccess({})),
          catchError((error) => of(new AppActions.AppLoadFailure(error))),
        ),
      ),
    ),
  );

  buscarReceitasMes$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AppActions.buscarReceitasMes),
      mergeMap(({ payload }) => {
        if (!payload?.start || !payload?.end) {
          return of(
            AppActions.buscarReceitasMesFailure({
              error: 'Período não definido',
            }),
          );
        }

        return this.movementService
          .getReceitas(
            payload.page ?? 0,
            payload.size ?? 10,
            toApiDate(payload.start),
            toApiDate(payload.end),
          )
          .pipe(
            map((response) =>
              AppActions.buscarReceitasMesSuccess({
                receitas: response.content ?? [],
              }),
            ),
            catchError((error) =>
              of(AppActions.buscarReceitasMesFailure({ error })),
            ),
          );
      }),
    ),
  );

  buscarDespesasMes$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AppActions.buscarDespesasMes),
      mergeMap(({ payload }) => {
        if (!payload?.start || !payload?.end) {
          return of(
            AppActions.buscarDespesasMesFailure({
              error: 'Período não definido',
            }),
          );
        }

        return this.movementService
          .getDespesas(
            payload.page ?? 0,
            payload.size ?? 10,
            toApiDate(payload.start),
            toApiDate(payload.end),
          )
          .pipe(
            map((response) =>
              AppActions.buscarDespesasMesSuccess({
                despesas: response.content ?? [],
              }),
            ),
            catchError((error) =>
              of(AppActions.buscarDespesasMesFailure({ error })),
            ),
          );
      }),
    ),
  );

  buscarPatrimonios$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AppActions.buscarPatrimoniosForUser),
      mergeMap(({ payload }) => {
        if (!payload?.userId) {
          return of(
            AppActions.buscarPatrimoniosFailure({
              error: 'Usuário não definido',
            }),
          );
        }

        if (!payload?.year || !payload?.month) {
          const yearSearch = payload.year ?? new Date().getFullYear();
          const monthSearch = payload.month ?? new Date().getMonth() + 1;
          return this.patrimonyService
            .getPatrimoniesForUser(
              payload.page ?? 0,
              payload.size ?? 100,
              payload.userId,
              yearSearch,
              monthSearch,
            )
            .pipe(
              map((response) =>
                AppActions.buscarPatrimoniosSuccess({
                  patrimonios: response.content ?? [],
                }),
              ),
              catchError((error) =>
                of(AppActions.buscarPatrimoniosFailure({ error })),
              ),
            );
        } else {
          return this.patrimonyService
            .getPatrimoniesUntilDate(
              payload.userId,
              payload.year,
              payload.month,
            )
            .pipe(
              map((response) =>
                AppActions.buscarPatrimoniosSuccess({
                  patrimonios: response,
                }),
              ),
              catchError((error) =>
                of(AppActions.buscarPatrimoniosFailure({ error })),
              ),
            );
        }
      }),
    ),
  );

  buscarHistoricoPatrimonio$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AppActions.buscarHistoricoPatrimonio),
      mergeMap(({ payload }) => {
        if (!payload?.userId) {
          return of(
            AppActions.buscarPatrimoniosFailure({
              error: 'Usuário não definido',
            }),
          );
        }

        if (!payload?.year || !payload?.month) {
          const yearSearch = payload.year ?? new Date().getFullYear();
          const monthSearch = payload.month ?? new Date().getMonth() + 1;
          return this.patrimonyService
            .getPatrimoniesForUser(
              payload.page ?? 0,
              payload.size ?? 100,
              payload.userId,
              yearSearch,
              monthSearch,
            )
            .pipe(
              map((response) =>
                AppActions.buscarPatrimoniosSuccess({
                  patrimonios: response.content ?? [],
                }),
              ),
              catchError((error) =>
                of(AppActions.buscarPatrimoniosFailure({ error })),
              ),
            );
        }

        const datas = [];

        for (let i = 0; i < 4; i++) {
          const data = new Date(payload.year, payload.month - 1 - i);

          datas.push({
            year: data.getFullYear(),
            month: data.getMonth() + 1,
          });
        }

        return forkJoin(
          datas.map(({ year, month }) =>
            this.patrimonyService.getPatrimoniesUntilDate(
              payload.userId,
              year,
              month,
            ),
          ),
        ).pipe(
          map((historico) => {
            const patrimonios = historico.map((patrimonio, index) => {
              return {
                patrimonios: patrimonio,
                mesReferencia: payload.month - index,
              };
            });
            return AppActions.buscarHistoricoPatrimonioSuccess({
              patrimonios: patrimonios,
            });
          }),
          catchError((error) =>
            of(AppActions.buscarPatrimoniosPorMesFailure({ error })),
          ),
        );
      }),
    ),
  );

  buscarPatrimoniosPorMes$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AppActions.buscarPatrimoniosPorMes),
      mergeMap(({ payload }) =>
        this.patrimonyService
          .getPatrimonyTotalsByMonthForUser(payload.userId)
          .pipe(
            map((response) =>
              AppActions.buscarPatrimoniosPorMesSuccess({
                patrimonios: response,
              }),
            ),
            catchError((error) =>
              of(AppActions.buscarPatrimoniosPorMesFailure({ error })),
            ),
          ),
      ),
    ),
  );

  buscarTotalPatrimoniosPorMes$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AppActions.buscarTotalPatrimoniosPorMes),
      mergeMap(({ payload }) =>
        this.patrimonyService
          .getPatrimonyTotalForUser(payload.userId, payload.year, payload.month)
          .pipe(
            map((response) =>
              AppActions.buscarTotalPatrimoniosPorMesSuccess({
                patrimonios: response,
              }),
            ),
            catchError((error) =>
              of(AppActions.buscarTotalPatrimoniosPorMesFailure({ error })),
            ),
          ),
      ),
    ),
  );

  buscarCategorias$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AppActions.buscarCategorias),
      mergeMap(({ payload }) =>
        this.categoryService
          .getCategories(payload.page ?? 0, payload.size ?? 100)
          .pipe(
            map((response) =>
              AppActions.buscarCategoriasSuccess({
                categorias: response.content ?? [],
              }),
            ),
            catchError((error) =>
              of(AppActions.buscarCategoriasFailure({ error })),
            ),
          ),
      ),
    ),
  );

  buscarMediaReceitasAnuais$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AppActions.buscarMediaAnualDeReceitas),
      mergeMap(({ payload }) => {
        if (!payload?.userId) {
          return of(
            AppActions.buscarMediaAnualDeReceitasFailure({
              error: 'Usuário não definido',
            }),
          );
        }

        return this.movementService.getMediaReceitasAnuais(payload.year).pipe(
          map((response) =>
            AppActions.buscarMediaAnualDeReceitasSuccess({
              media: response,
            }),
          ),
          catchError((error) =>
            of(AppActions.buscarMediaAnualDeReceitasFailure({ error })),
          ),
        );
      }),
    ),
  );

  buscarReceitasMensais$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AppActions.buscarReceitasMensais),
      mergeMap(({ payload }) => {
        if (!payload?.userId) {
          return of(
            AppActions.buscarReceitasMensaisFailure({
              error: 'Usuário não definido',
            }),
          );
        }

        return this.movementService.getReceitasMensais(payload.year).pipe(
          map((response) =>
            AppActions.buscarReceitasMensaisSuccess({
              receitasMensais: response,
            }),
          ),
          catchError((error) =>
            of(AppActions.buscarReceitasMensaisFailure({ error })),
          ),
        );
      }),
    ),
  );

  constructor(
    private actions$: Actions,
    private movementService: MovementService,
    private patrimonyService: PatrimonyService,
    private categoryService: CategoryService,
  ) {}
}

function toApiDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
