
import Swal from 'sweetalert2'
export const AlertToast = (alert_toast) => {
  Swal.fire({
    position: 'top',
    icon: alert_toast.success,
    title: alert_toast.title,
    showConfirmButton: false,
    timer: 1500,
    customClass: {
      popup: 'custom-toast-position'
    }
  });
}

 
