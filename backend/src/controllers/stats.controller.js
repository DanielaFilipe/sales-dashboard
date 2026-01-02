const pool = require("../db/connection");

exports.getKpis = async (req, res) => {
    const [rows] = await pool.query(`
    SELECT 
      ROUND(SUM(total_value),2) AS total_sales,
      COUNT(*) AS total_orders
    FROM sales
  `);
    res.json(rows[0]);
};

exports.salesByMonth = async (req, res) => {
    const [rows] = await pool.query(`
    SELECT 
      MONTH(sale_date) AS month,
      ROUND(SUM(total_value),2) AS total_sales
    FROM sales
    GROUP BY MONTH(sale_date)
    ORDER BY month
  `);
    res.json(rows);
};

exports.salesByCategory = async (req, res) => {
    const [rows] = await pool.query(`
    SELECT 
      c.name AS category,
      ROUND(SUM(s.total_value),2) AS total_sales
    FROM sales s
    JOIN products p ON s.id_product = p.id_product
    JOIN categories c ON p.id_category = c.id_category
    GROUP BY c.name
    ORDER BY total_sales DESC
  `);
    res.json(rows);
};

exports.salesByRegion = async (req, res) => {
    const [rows] = await pool.query(`
    SELECT 
      r.name AS region,
      ROUND(SUM(s.total_value),2) AS total_sales
    FROM sales s
    JOIN regions r ON s.id_region = r.id_region
    GROUP BY r.name
  `);
    res.json(rows);
};