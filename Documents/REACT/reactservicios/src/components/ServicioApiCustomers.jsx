import axios from "axios";
import React, { Component } from "react";

export default class ServicioApiCustomers extends Component {
    state = {
        customers: [],
    };

    url = "https://services.odata.org/V4/Northwind/Northwind.svc/Customers";
    loadCustomers = () => {
        console.log("Leyendo.... antes del servicio");
        axios.get(this.url).then(response => {
            console.log("leyendooooo servicio");
            this.setState({
                customers: response.data.value,
            });
        });
        console.log("Leyendo.... despues del servicio");
    };
    componentDidMount = () => {
        console.log("Creando component");
        this.loadCustomers();
    };
    render() {
        return (
            <>
                <div>Servicio Api Customers</div>

                <button onClick={this.componentDidMount} className="bg-gradient-to-b from-green-300 to-violet-500 p-4 m-2 text-white">
                    Load Customers
                </button>

                {this.state.customers.map((valor, index) => {
                    return (
                        <h3 key={index} className="text-red-400">
                            {valor.ContactName}
                        </h3>
                    );
                })}
            </>
        );
    }
}
