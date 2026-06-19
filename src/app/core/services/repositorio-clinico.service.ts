import { BehaviorSubject, Observable } from 'rxjs';
import { EntidadClinica } from '../models/entidad-clinica.model';

/**
 * Servicio abstracto genérico para reutilizar operaciones CRUD en memoria.
 * MascotaService, CitaService e HistorialService heredan de esta clase.
 */
export abstract class RepositorioClinicoService<T extends EntidadClinica> {
  protected readonly registrosSubject: BehaviorSubject<T[]>;

  protected constructor(registrosIniciales: T[]) {
    this.registrosSubject = new BehaviorSubject<T[]>(registrosIniciales);
  }

  protected get registros$(): Observable<T[]> {
    return this.registrosSubject.asObservable();
  }

  protected get registrosActuales(): T[] {
    return this.registrosSubject.getValue();
  }

  protected agregarRegistro(registro: T): T {
    this.registrosSubject.next([...this.registrosActuales, registro]);
    return registro;
  }

  protected anteponerRegistro(registro: T): T {
    this.registrosSubject.next([registro, ...this.registrosActuales]);
    return registro;
  }

  protected actualizarRegistro(id: string, actualizar: (registro: T) => T): void {
    this.registrosSubject.next(
      this.registrosActuales.map((registro) => registro.id === id ? actualizar(registro) : registro)
    );
  }

  protected eliminarRegistro(id: string): void {
    this.registrosSubject.next(this.registrosActuales.filter((registro) => registro.id !== id));
  }

  protected obtenerRegistro(id: string): T | undefined {
    return this.registrosActuales.find((registro) => registro.id === id);
  }

  obtenerResumenes(): string[] {
    return this.registrosActuales.map((registro) => registro.obtenerResumen());
  }
}
