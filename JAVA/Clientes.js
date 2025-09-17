fetch("https://localhost:7110/api/clientes")
 .then(res => res.json())
 .then(data => console.log(data));

function EditarCliente() {
  let editar = {
    id: document.getElementById('idInputModal').value,
    isComplete: document.getElementById('idInputModal').checked
  };
  fetch("https://localhost:7110/api/clientes"), {
    method: 'PUT',
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json'
    },
  
  }
  .then(() => {
    Get: EditarCliente();
    $('#EditarClientes').modal('hide');
  })
  .catch(error => console.error('Error al editar el DNI, NOMBRE, APELLIDO', error));
}

function DeleteCliente(id) {
  let confirmDelete = confirm("¿Estás seguro de que deseas eliminar este Cliente?");
  if (confirmDelete == true) {
    console.log('Eliminando Cliente con ID:', id);
    DeleteClienteConfirm(id);
  } else {
    console.log('Eliminación cancelada');
  }
}
function AgregarCliente() {
  let nombreVariable = { 
    getElementById  : document.getElementById('Agregar').value };

  fetch('https://localhost:7110/api/clientes', {
    method: 'POST',
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(AgregarCliente)
  })
  .then(response => response.json())
  .then(data => {
    console.log('Cliente agregado:', data);
    GetCliente();
    $('#AgregarClientes').modal('hide');
  })
  .catch(error => console.error('Error al agregar el Cliente:', error));
}








 
