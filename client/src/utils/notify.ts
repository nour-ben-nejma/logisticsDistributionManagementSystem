import Swal, { type SweetAlertIcon } from 'sweetalert2';

export const notifySuccess = (title: string, text?: string, timer = 2200) => {
  return Swal.fire({
    icon: 'success',
    title,
    text: text || undefined,
    confirmButtonText: 'OK',
    confirmButtonColor: '#0F172A',
    timer,
    timerProgressBar: true,
    showConfirmButton: timer <= 0,
  });
};

export const notifyError = (title: string, message?: string) => {
  return Swal.fire({
    icon: 'error',
    title,
    html: message || 'Une erreur est survenue.',
    confirmButtonText: 'Fermer',
    confirmButtonColor: '#dc2626',
  });
};

export const confirmAction = async ({
  title,
  text,
  html,
  confirmButtonText = 'Confirmer',
  cancelButtonText = 'Annuler',
  confirmButtonColor = '#dc2626',
  icon = 'warning' as SweetAlertIcon,
}: {
  title: string;
  text?: string;
  html?: string;
  confirmButtonText?: string;
  cancelButtonText?: string;
  confirmButtonColor?: string;
  icon?: SweetAlertIcon;
}) => {
  return Swal.fire({
    icon,
    title,
    ...(html ? { html } : { text }),
    showCancelButton: true,
    reverseButtons: true,
    confirmButtonText,
    cancelButtonText,
    confirmButtonColor,
    cancelButtonColor: '#e2e8f0',
  });
};
