import {
    BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer
} from "recharts";

export default function CategoryBarChart({ data }) {
    const formattedData = data.map(item => ({
        category: item.category,
        total_sales: Number(item.total_sales)
    }));

    return (
        <ResponsiveContainer width="100%" height={300}>
            <BarChart data={formattedData}>
                <XAxis dataKey="category" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="total_sales" fill="#16a34a" />
            </BarChart>
        </ResponsiveContainer>
    );
}