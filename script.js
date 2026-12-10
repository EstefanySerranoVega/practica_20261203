const botonTema = document.getElementById('btn-tema');
botonTema.addEventListener('click', () => {
    document.body.classList.toggle('modo-oscuro');
});
const btnCalcular = document.getElementById('btn-calcular');

btnCalcular.addEventListener('click', () => {
    const nota1 = parseFloat(document.getElementById('nota1').value) || 0;
    const nota2 = parseFloat(document.getElementById('nota2').value) || 0;
    const nota3 = parseFloat(document.getElementById('nota3').value) || 0;
    let estado;
    const promedio = (nota1 + nota2 + nota3) / 3;
    if(promedio >= 51){
        estado = "Aprobado";
    } else {
        estado = "Reprobado";
    }
    document.getElementById('resultado-promedio').textContent = `Promedio: ${promedio.toFixed(2)} - Estado: ${estado}`;
    document.getElementById('resultado-promedio').classList.remove('Aprobado', 'Reprobado');
    document.getElementById('resultado-promedio').classList.add(estado);
});