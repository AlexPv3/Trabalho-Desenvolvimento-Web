// REQUISITO 4: nome do banco
const DB_NAME = "@ALEX_DATABASE";
let registros = JSON.parse(localStorage.getItem(DB_NAME)) || [];

// REQUISITO 5 Seleção de elementos
const ui = {
    form: document.getElementById('form-cadastro'),
    grid: document.getElementById('container-grid'),
    busca: document.getElementById('filtro-busca'),
    frase: document.getElementById('resumo-frase'),
    barraGeral: document.getElementById('barra-geral-fill')
};

// REQUISITO 6: criar cards e atualizar tela
const render = () => {
    // save 
    localStorage.setItem(DB_NAME, JSON.stringify(registros));
    ui.grid.innerHTML = "";

    const filtro = ui.busca.value.toLowerCase();
    const filtrados = registros.filter(r => r.materia.toLowerCase().includes(filtro));

    let somaHoras = 0;
    let somaLidas = 0;
    // criar cards (REQUISITO 5)
    filtrados.forEach((item, i) => {
        const porcento = item.total > 0 ? Math.round((item.lidas / item.total) * 100) : 0;
        
        const card = document.createElement('div');
        card.className = 'item-card';
        card.innerHTML = `
            <h4>${item.materia}</h4>
            <p>${item.professor} | ${item.area}</p>
            <div class="barra-bg">
                <div class="barra-fill" style="width:${porcento}%"></div>
            </div>
            <div class="card-footer">
                <span>Lidas: <strong>${item.lidas} / ${item.total}h</strong></span>
                <strong style="color:var(--azul)">${porcento}%</strong>
            </div>
            <div class="acoes">
                <button onclick="editar(${i})" class="btn-edit">EDITAR</button>
                <button onclick="remover(${i})" class="btn-del">EXCLUIR</button>
            </div>
        `;
        ui.grid.appendChild(card);

        somaHoras += Number(item.total);
        somaLidas += Number(item.lidas);
    });
    // muda a barra de performance geral (REQUISITO 5)
    const percFinal = somaHoras > 0 ? Math.round((somaLidas / somaHoras) * 100) : 0;
    ui.barraGeral.style.width = `${percFinal}%`;
    ui.frase.innerHTML = `Performance: <span style="color:white; font-weight:700">${percFinal}%</span> (${somaLidas}h de ${somaHoras}h totais)`;
};

// REQUISITO 6: add novos registros
ui.form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const dados = {
        materia: document.getElementById('nome-materia').value,
        professor: document.getElementById('nome-professor').value,
        total: document.getElementById('total-horas').value,
        lidas: document.getElementById('horas-lidas').value,
        area: document.getElementById('area-conhecimento').value
    };

    registros.push(dados);
    ui.form.reset();
    render();
});

// REQUISITO 6: delete 
window.remover = (idx) => {
    if(confirm("Deseja apagar este registro?")) {
        registros.splice(idx, 1);
        render();
    }
};

// REQUISITO 6: Editar
window.editar = (idx) => {
    const r = registros[idx];
    document.getElementById('nome-materia').value = r.materia;
    document.getElementById('nome-professor').value = r.professor;
    document.getElementById('total-horas').value = r.total;
    document.getElementById('horas-lidas').value = r.lidas;
    document.getElementById('area-conhecimento').value = r.area;
    
    registros.splice(idx, 1);
    render();
};
// filtro de busta ativo requesito 5
ui.busca.addEventListener('input', render);
render();