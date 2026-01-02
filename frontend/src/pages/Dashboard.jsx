import { useEffect, useState } from "react";
import api from "../services/api";
import KPICard from "../components/KPICard";
import SalesLineChart from "../components/SalesLineChart";
import CategoryBarChart from "../components/CategoryBarChart";
import RegionPieChart from "../components/RegionPieChart";

export default function Dashboard() {
    const [kpis, setKpis] = useState({});
    const [salesByMonth, setSalesByMonth] = useState([]);
    const [salesByCategory, setSalesByCategory] = useState([]);
    const [salesByRegion, setSalesByRegion] = useState([]);

    useEffect(() => {
        api.get("/stats/kpis").then(res => setKpis(res.data));
        api.get("/stats/sales-by-month").then(res => setSalesByMonth(res.data));
        api.get("/stats/sales-by-category").then(res => setSalesByCategory(res.data));
        api.get("/stats/sales-by-region").then(res => setSalesByRegion(res.data));
    }, []);

    return (
        <div style={{ padding: "30px" }}>
            <h1>Dashboard de Vendas</h1>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: "20px" }}>
                <KPICard
                    title="Total de Vendas (€)"
                    value={kpis.total_sales ? `${kpis.total_sales} €` : "—"}
                />

                <KPICard
                    title="Número de Vendas"
                    value={kpis.total_orders ?? "—"}
                />
            </div>

            <h2>Vendas por Mês</h2>
            <SalesLineChart data={salesByMonth} />

            <h2>Vendas por Categoria</h2>
            <CategoryBarChart data={salesByCategory} />

            <h2>Vendas por Região</h2>
            <RegionPieChart data={salesByRegion} />
        </div>
    );
}