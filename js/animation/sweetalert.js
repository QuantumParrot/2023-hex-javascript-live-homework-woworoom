const confirmButton = { confirmButtonColor: '#6A33F8', confirmButtonText: '確定' }

const cancelButton = { cancelButtonColor: '#797979', cancelButtonText: '取消' }

export function toastAlert(config) {

    const { icon, title, position = 'top-end', timer = 1000, timerProgressBar = true } = config;

    Swal.fire({

        toast: true,
        showConfirmButton: false,
        position, icon, title, timer, timerProgressBar,

    })

}

export async function confirmAlert(config) {

    return await Swal.fire({

        ...confirmButton, ...cancelButton,
        ...config,
        
        showConfirmButton: true, showCancelButton: true, 

    })

}