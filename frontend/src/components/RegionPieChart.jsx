import {
    PieChart, Pie, Tooltip, ResponsiveContainer
} from "recharts";

export default function RegionPieChart({ data }) {
    const formattedData = data.map(item => ({
        region: item.region,
        total_sales: Number(item.total_sales)
    }));

    return (
        <ResponsiveContainer width="100%" height={300}>
            <PieChart>
                <Pie
                    data={formattedData}
                    dataKey="total_sales"
                    nameKey="region"
                    outerRadius={110}
                    fill="#f97316"
                    label
                />
                <Tooltip />
            </PieChart>
        </ResponsiveContainer>
    );
}