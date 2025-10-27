import { createApp } from "vue";
import App from "./App.vue";
import router from "./Router";

var app = createApp(App);
app.config.globalProperties.$filters = {
    getParInpar(numero) {
        if (numero % 2 == 0) {
            return true;
        }
        return false;
    },
    getOperacion(numero) {
        var resultados = this.getResultado(numero);

        const filasHtml = resultados
            .map((resultado, index) => {
                return `
                <tr class="text-sm border-b border-gray-200 hover:bg-indigo-50/50 transition-colors">
                    <td class="px-4 py-2 text-center">${numero}</td>
                    <td class="px-4 py-2 text-center text-indigo-600 font-bold">x</td>
                    <td class="px-4 py-2 text-center">${index}</td>
                    <td class="px-4 py-2 text-center font-bold text-lg">=</td>
                    <td class="px-4 py-2 text-right font-medium bg-indigo-100">${resultado}</td>
                </tr>
            `;
            })
            .join("");

        return `
            <div class="shadow-xl rounded-xl overflow-hidden mt-6 bg-white border border-gray-100 max-w-sm mx-auto">
                <table class="min-w-full divide-y divide-gray-200">
                    <caption class="p-3 text-lg font-semibold text-white bg-indigo-700 border-b">Tabla del ${numero}</caption>
                    <thead>
                        <tr class="bg-indigo-600 text-white uppercase text-xs leading-normal">
                            <th class="py-3 px-4 text-center">Base</th>
                            <th class="py-3 px-4 text-center">Op.</th>
                            <th class="py-3 px-4 text-center">Multiplicador</th>
                            <th class="py-3 px-4 text-center">Igual</th>
                            <th class="py-3 px-4 text-right">Resultado</th>
                        </tr>
                    </thead>
                    <tbody class="text-gray-700 text-sm font-light divide-y divide-gray-100">
                        ${filasHtml}
                    </tbody>
                </table>
            </div>
        `;
    },
    getResultado(numero) {
        var resultado = [];
        for (let i = 1; i <= 10; i++) {
            resultado.push(numero * i);
        }

        return resultado;
    },
};
app.use(router).mount("#app");
