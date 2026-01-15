document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('miFormulario');
    const btnEnviar = document.getElementById('btn-enviar');
    const btnReset = document.getElementById('btn-reset');

    const campos = {
        nombre: document.getElementById('nombre'),
        email: document.getElementById('email'),
        password: document.getElementById('password'),
        confirm: document.getElementById('confirm-password'),
        edad: document.getElementById('edad')
    };

    const errores = {
        nombre: document.getElementById('error-nombre'),
        email: document.getElementById('error-email'),
        password: document.getElementById('error-password'),
        confirm: document.getElementById('error-confirm'),
        edad: document.getElementById('error-edad')
    };

    function limpiarClases(campo) {
        campo.classList.remove('valid', 'invalid');
        const clave = Object.keys(campos).find(key => campos[key] === campo);
        if (clave) errores[clave].textContent = '';
    }

    function validarNombre() {
        const valor = campos.nombre.value.trim();
        if (valor.length < 3) {
            errores.nombre.textContent = 'Nombre debe tener mínimo 3 caracteres.';
            campos.nombre.classList.add('invalid');
            return false;
        } else {
            limpiarClases(campos.nombre);
            campos.nombre.classList.add('valid');
            return true;
        }
    }

    function validarEmail() {
        const email = campos.email.value.trim();
        const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!regex.test(email)) {
            errores.email.textContent = 'Email debe tener formato válido (ej: usuario@dominio.com).';
            campos.email.classList.add('invalid');
            return false;
        } else {
            limpiarClases(campos.email);
            campos.email.classList.add('valid');
            return true;
        }
    }

    function validarPassword() {
        const password = campos.password.value;
        const regex = /^(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?])[A-Za-z\d!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]{8,}$/;
        if (!regex.test(password)) {
            errores.password.textContent = 'Mínimo 8 caracteres, 1 número Y 1 carácter especial.';
            campos.password.classList.add('invalid');
            return false;
        } else {
            limpiarClases(campos.password);
            campos.password.classList.add('valid');
            return true;
        }
    }

    function validarConfirm() {
        if (campos.confirm.value !== campos.password.value) {
            errores.confirm.textContent = 'Las contraseñas deben coincidir.';
            campos.confirm.classList.add('invalid');
            return false;
        } else {
            limpiarClases(campos.confirm);
            campos.confirm.classList.add('valid');
            return true;
        }
    }

    function validarEdad() {
        const valor = campos.edad.value;
        const edad = parseInt(valor);
        if (isNaN(edad) || edad < 18 || valor === '') {
            errores.edad.textContent = 'Debes ser mayor o igual a 18 años.';
            campos.edad.classList.add('invalid');
            return false;
        } else {
            limpiarClases(campos.edad);
            campos.edad.classList.add('valid');
            return true;
        }
    }

    function validarTodo() {
        const valido = validarNombre() && validarEmail() && validarPassword() && 
                      validarConfirm() && validarEdad();
        btnEnviar.disabled = !valido;
        return valido;
    }

    // EVENTOS - AQUÍ ESTÁ LA CLAVE:
    campos.nombre.addEventListener('input', () => { validarNombre(); validarTodo(); });
    campos.nombre.addEventListener('blur', () => { validarNombre(); validarTodo(); });
    
    campos.email.addEventListener('input', () => { validarEmail(); validarTodo(); });
    campos.email.addEventListener('blur', () => { validarEmail(); validarTodo(); });
    
    campos.password.addEventListener('input', () => { validarPassword(); validarConfirm(); validarTodo(); });
    
    campos.confirm.addEventListener('input', () => { validarConfirm(); validarTodo(); });
    
    campos.edad.addEventListener('input', () => { validarEdad(); validarTodo(); });
    campos.edad.addEventListener('blur', () => { validarEdad(); validarTodo(); });

    // Submit
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        if (validarTodo()) {
            alert('¡Formulario enviado correctamente! ✅\nNombre: ' + campos.nombre.value);
        }
    });

    // Reset
    btnReset.addEventListener('click', function() {
        form.reset();
        Object.values(campos).forEach(campo => {
            limpiarClases(campo);
        });
        btnEnviar.disabled = true;
    });

    // VALIDAR AL INICIO
    validarTodo();
});


