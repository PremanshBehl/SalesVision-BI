import pandas as pd

# Load the Excel file (renamed as .csv by user)
df = pd.read_excel('data/superstore_cleaned.csv')

# Column Mapping to match previous implementation
column_mapping = {
    'Order.Date': 'Order_Date',
    'Order.ID': 'Order_ID',
    'Ship.Date': 'Ship_Date',
    'Ship.Mode': 'Ship_Mode',
    'Customer.ID': 'Customer_ID',
    'Sub.Category': 'Sub_Category',
    'Profit.Margin': 'profit_margin',
    'Order.Processing.Days': 'order_processing_days',
    'Discount.Category': 'discount_category',
    'Sales.Category': 'sales_category',
    'Product.Name': 'Product_Name'
}

# Rename columns
df.rename(columns=column_mapping, inplace=True)

# Save as data.csv for dashboard and cleaned_sales_data.csv for consistency
df.to_csv('data/cleaned_sales_data.csv', index=False)
df.to_csv('dashboard/public/data.csv', index=False)

print("✅ Data converted and mapped successfully.")
print("Updated columns:", df.columns.tolist())
