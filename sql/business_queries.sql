-- ==================================================================================
-- E-Commerce Sales & Customer Analytics: Business Analysis Queries
-- ==================================================================================
-- Purpose: Professional SQL queries for deep-dive sales and customer analysis.
-- Dataset: Superstore E-Commerce Dataset (Cleaned)
-- ==================================================================================

-- 1. Sales Analysis: Overall Performance
-- Key Question: What is our total sales, profit, and average margin?
SELECT 
    ROUND(SUM(Sales), 2) AS Total_Sales,
    ROUND(SUM(Profit), 2) AS Total_Profit,
    ROUND(AVG(profit_margin) * 100, 2) AS Avg_Profit_Margin_Pct,
    COUNT(Order_ID) AS Total_Orders
FROM cleaned_sales_data;


-- 2. Monthly Sales Trends
-- Key Question: How are sales trending month-over-month?
SELECT 
    strftime('%Y-%m', Order_Date) AS Month,
    ROUND(SUM(Sales), 2) AS Monthly_Sales,
    ROUND(SUM(Profit), 2) AS Monthly_Profit
FROM cleaned_sales_data
GROUP BY Month
ORDER BY Month;


-- 3. Regional Performance Analysis
-- Key Question: Which region is the most profitable?
SELECT 
    Region,
    ROUND(SUM(Sales), 2) AS Total_Sales,
    ROUND(SUM(Profit), 2) AS Total_Profit,
    ROUND(AVG(profit_margin) * 100, 2) AS Avg_Margin_Pct
FROM cleaned_sales_data
GROUP BY Region
ORDER BY Total_Profit DESC;


-- 4. Customer Segmentation Analysis
-- Key Question: Which customer segment generates the highest revenue?
SELECT 
    Segment,
    COUNT(DISTINCT Customer_ID) AS Customer_Count,
    ROUND(SUM(Sales), 2) AS Total_Sales,
    ROUND(SUM(Profit), 2) AS Total_Profit,
    ROUND(SUM(Sales) / COUNT(DISTINCT Customer_ID), 2) AS Sales_Per_Customer
FROM cleaned_sales_data
GROUP BY Segment
ORDER BY Total_Sales DESC;


-- 5. Top 10 Customers by Sales
-- Key Question: Who are our most valuable customers?
SELECT 
    Customer_ID,
    COUNT(Order_ID) AS Order_Count,
    ROUND(SUM(Sales), 2) AS Total_Sales,
    ROUND(SUM(Profit), 2) AS Total_Profit
FROM cleaned_sales_data
GROUP BY Customer_ID
ORDER BY Total_Sales DESC
LIMIT 10;


-- 6. Category and Sub-category Performance
-- Key Question: Which product categories are driving growth vs. losing money?
SELECT 
    Category,
    Sub_Category,
    ROUND(SUM(Sales), 2) AS Total_Sales,
    ROUND(SUM(Profit), 2) AS Total_Profit,
    ROUND(AVG(profit_margin) * 100, 2) AS Profit_Margin_Pct
FROM cleaned_sales_data
GROUP BY Category, Sub_Category
ORDER BY Category, Total_Sales DESC;


-- 7. Discount Impact Analysis
-- Key Question: Does higher discounting lead to higher sales or just lower profit?
SELECT 
    discount_category,
    COUNT(*) AS Order_Count,
    ROUND(AVG(Sales), 2) AS Avg_Sales,
    ROUND(AVG(Profit), 2) AS Avg_Profit,
    ROUND(AVG(profit_margin) * 100, 2) AS Avg_Margin_Pct
FROM cleaned_sales_data
GROUP BY discount_category
ORDER BY Avg_Margin_Pct DESC;


-- 8. Shipping Performance Analysis
-- Key Question: Is there a correlation between shipping mode and order processing time?
SELECT 
    Ship_Mode,
    ROUND(AVG(order_processing_days), 2) AS Avg_Processing_Days,
    COUNT(*) AS Total_Orders
FROM cleaned_sales_data
GROUP BY Ship_Mode
ORDER BY Avg_Processing_Days;


-- 9. Profitability by Sales Category
-- Key Question: Are 'Large' sales more profitable than 'Small' sales?
SELECT 
    sales_category,
    COUNT(*) AS Order_Count,
    ROUND(SUM(Sales), 2) AS Total_Sales,
    ROUND(SUM(Profit), 2) AS Total_Profit,
    ROUND(AVG(profit_margin) * 100, 2) AS Avg_Margin_Pct
FROM cleaned_sales_data
GROUP BY sales_category
ORDER BY Total_Sales DESC;
