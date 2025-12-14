import { loadEmployees } from './modules/init.js';

// GET DOM ELEMENTS
let empTable = document.querySelector('#employees');
let empCount = document.querySelector('#empCount');

// BUILD THE EMPLOYEES TABLE WHEN THE PAGE LOADS
(async function() {
    const employees = await loadEmployees();
    buildGrid(employees);
})();

// DELETE EMPLOYEE
empTable.addEventListener('click', (e) => {
    if (e.target.classList.contains('delete')) {
        if (confirm('Are you sure you want to delete this employee?')) {
            let rowIndex = e.target.parentNode.parentNode.rowIndex;
            empTable.deleteRow(rowIndex);
        }
    }
});

// BUILD THE EMPLOYEES GRID
function buildGrid(employees) {
    empTable.lastElementChild?.remove(); // remove old tbody
    let tbody = document.createElement('tbody');

    for (let employee of employees) {
        tbody.innerHTML += `
        <tr>
            <td>${employee.id}</td>
            <td>${employee.name}</td>
            <td>${employee.extension}</td>
            <td><a href="mailto:${employee.email}">${employee.email}</a></td>
            <td>${employee.department}</td>
            <td><button class="btn btn-sm btn-danger delete">X</button></td>
        </tr>
        `;
    }

    empTable.appendChild(tbody);
    empCount.value = `(${employees.length})`;
}