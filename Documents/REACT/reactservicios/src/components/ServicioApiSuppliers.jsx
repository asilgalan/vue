import axios from "axios";
import React, { Component } from "react";

export default class ServicioApiSuppliers extends Component {
    state = {
        personal: [],
        supplierID: 0,
        contactName: "",
    };

    valorid = React.createRef();

    url = "https://services.odata.org/V4/Northwind/Northwind.svc/Suppliers";
    loadSuppliers = () => {
        axios.get(this.url).then(response => {
            this.setState({
                personal: response.data.value,
            });
        });
    };

    componentDidMount = () => {
        this.loadSuppliers();
    };

    formSuppliers = event => {
        event.preventDefault();
        var numero = this.valorid.current.value;
        const respuesta = this.state.personal.find(valor => valor.supplierID == numero);

        if (respuesta) {
            console.log("Los datos son" + respuesta.supplierID);
        }
    };

    render() {
        return (
            <>
                <li>
                    {this.state.personal.map((valor, index) => {
                        return (
                            <>
                                <ul key={index.supplierID}>
                                    {valor.SupplierID}, con nombre {valor.contactName}
                                </ul>
                            </>
                        );
                    })}
                </li>

                <form onSubmit={this.formSuppliers}>
                    <label htmlFor="">Buscar por id</label>
                    <input type="text" ref={this.valorid} />
                    <button className="bg-gradient-to-b from-green-300 to-violet-500 p-4 m-2 text-white">Consultar</button>
                </form>

                <h3> Id :{this.state.supplierID}</h3>
                <h3>contact name: {this.state.contactName}</h3>
            </>
        );
    }
}
