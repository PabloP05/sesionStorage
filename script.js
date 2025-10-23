/*********************************************************************************************************
 *
 *  EJERCICIO PARA PRACTICAR
 *  1. Crea un formulario con un campo para el nombre del usuario.2
 *  2. Cuando el usuario escriba su nombre y pulse un botón, guarda el nombre en sessionStorage.
 *  3. Al recargar la página, muestra un mensaje tipo:
 *      Bienvenido de nuevo, [nombre]", si el dato existe en sessionStorage.
 *  4. Añade un botón “Cerrar sesión” que elimine los datos de sessionStorage.
 *
 *  (Este ejercicio no requiere todavía manipular el DOM a fondo; puedes hacerlo con prompt() y alert()
 *
 *********************************************************************************************************/

if (sessionStorage.length > 0) {
    alert(`Bien venido ${sessionStorage.getItem('nombrePractica')}`);
}

//let nombre = prompt('nombre usuario');
function guardar() {
    let nombre = document.getElementById('nombre').value;

    console.log(nombre);
    sessionStorage.setItem('nombrePractica', nombre);
}



function cerrarSesion() { //la funcion se llama desde el onclick del boton
    sessionStorage.removeItem('nombrePractica');
    sessionStorage.clear();
}
