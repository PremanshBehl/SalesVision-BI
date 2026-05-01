import pandas as pd
import numpy as np

# Load base data
df = pd.read_csv('/Users/premanshbehl/Desktop/Sales Dashboard/sales.csv')

# Convert dates
df['Order_Date'] = pd.to_datetime(df['Order_Date'])
df['Ship_Date'] = pd.to_datetime(df['Ship_Date'])

# Derived Columns
# 1. profit_margin
df['profit_margin'] = (df['Profit'] / df['Sales']).round(4)

# 2. order_processing_days
df['order_processing_days'] = (df['Ship_Date'] - df['Order_Date']).dt.days

# 3. discount_category
def get_discount_category(d):
    if d == 0: return 'No Discount'
    if d <= 0.1: return 'Low (0-10%)'
    if d <= 0.2: return 'Medium (11-20%)'
    return 'High (>20%)'

df['discount_category'] = df['Discount'].apply(get_discount_category)

# 4. sales_category
sales_quantiles = df['Sales'].quantile([0.33, 0.66]).values
def get_sales_category(s):
    if s <= sales_quantiles[0]: return 'Small'
    if s <= sales_quantiles[1]: return 'Medium'
    return 'Large'

df['sales_category'] = df['Sales'].apply(get_sales_category)

# Save as cleaned dataset
df.to_csv('data/cleaned_sales_data.csv', index=False)
print("✅ Cleaned dataset created with derived columns.")
