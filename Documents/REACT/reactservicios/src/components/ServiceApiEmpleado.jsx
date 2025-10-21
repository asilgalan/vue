import axios from "axios";
import React, { Component } from "react";

export default class ServiceApiEmpleado extends Component {
    idcaja = React.createRef();
    state = {
        idDepartamento: 0,
        empleados: [],
    };

    url = "https://apiempleadosspgs.azurewebsites.net/";
    loadEmpleados = () => {
        var request = "api/Empleados/EmpleadosDepartamento/" + this.state.idDepartamento;

        axios.get(this.url + request).then(response => {
            console.log("obteniendo jjaaja: " + response.data.value);

            this.setState({
                empleados: response.data,
            });
            console.log("empleadoss" + this.state.empleados);
        });
    };

    formEmpleado = event => {
        event.preventDefault();

        var id = this.idcaja.current.value;

        this.setState({
            idDepartamento: id,
        });
        this.loadEmpleados();
    };
    render() {
        return (
            <>
                <div>Service Api Empleado</div>

                <form onSubmit={this.formEmpleado}>
                    <label htmlFor="">iD del departamento</label>
                    <input type="text" ref={this.idcaja} />
                    <button className="bg-gradient-to-b from-green-300 to-violet-500 p-4 m-2 text-white">Consultar</button>
                </form>

                {/* Mostrar empleados */}
                <ul>
                    {Array.isArray(this.state.empleados) &&
                        this.state.empleados.map((empleado, index) => (
                            <li key={index}>
                                {empleado.apellido} - {empleado.oficio}
                            </li>
                        ))}
                </ul>
            </>
        );
    }
}
