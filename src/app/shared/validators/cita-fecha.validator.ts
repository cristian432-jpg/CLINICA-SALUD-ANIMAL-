import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function horarioAtencionValidator(): ValidatorFn {
  return (group: AbstractControl): ValidationErrors | null => {
    const fecha = group.get('fecha')?.value as string;
    const hora  = group.get('hora')?.value as string;

    if (!fecha || !hora) return null;

    const fechaHora = new Date(`${fecha}T${hora}`);
    if (isNaN(fechaHora.getTime())) return null;

    const ahora = new Date();
    if (fechaHora <= ahora) return { fechaPasada: true };

    const horas = fechaHora.getHours();
    if (horas < 8 || horas >= 19) return { fueraHorario: true };

    return null;
  };
}
