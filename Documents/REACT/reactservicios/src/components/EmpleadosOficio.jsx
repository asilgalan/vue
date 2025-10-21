import axios from "axios";
import React, { Component } from "react";

export default class EmpleadosOficio extends Component {
    selecionado = React.createRef();
    state = {
        oficios: [],
    };

    url = "https://apiempleadosspgs.azurewebsites.net/api/Empleados";
    loadEmpleados = () => {
        axios.get(this.url).then(response => {
            const unicosOficios = [...new Set(response.data.map(empleados => empleados.oficio))];

            this.setState({
                oficios: unicosOficios,
            });
            console.log(this.state.oficios);
        });
    };

    loadOficios = () => {
        this.state.empleados.filter((valor, index) => {
            return this.state.empleados.indexOf(valor) === index;
        });
        console.log("filtrado" + this.state.empleados);
    };
    componentDidMount = () => {
        this.loadEmpleados();
    };

    render() {
        return <div>EmpleadosOficio</div>;
    }
}
