// Definir cantidad de pacientes
const pacientes = parseInt(prompt("Ingrese cantidad de pacientes:"));

// Inicializar matriz
const matriz = [];

for (let i = 0; i < pacientes; i++) {
    const cantidad = i + 1;
    window.alert("Paciente " + cantidad);

    const nombre = prompt("Ingrese nombre de paciente:");
    const edad = parseInt(prompt("Ingrese edad de paciente:"));
    const peso = parseInt(prompt("Ingrese peso de paciente [kg]:"));
    const sexo = prompt("Ingrese sexo (H o M) de paciente:");

    // Crear objeto paciente
    const paciente = {
        Nombre: nombre,
        Edad: edad,
        Peso: peso,
        Sexo: sexo
    };

    // Guardar en matriz
    matriz.push(paciente);
}

// Calcular promedio de peso
let suma = 0;
for (const elemento of matriz) {
    suma += elemento.Peso;
}

const promedio = (suma, pacientes) => suma / pacientes;
const promedioPacientes = promedio(suma, pacientes);

// Mostrar resultado en consola
console.log(
    "El promedio de los %i pacientes es de %i kilogramos",
    pacientes,
    promedioPacientes
);

// Mostrar resultado en la página
document.body.innerHTML = `<div id="resultado">
    El promedio de los ${pacientes} pacientes es de ${promedioPacientes} kg
</div>`;