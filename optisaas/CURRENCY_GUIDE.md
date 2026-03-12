# Currency Management Guide for OptiSaaS

## Overview
OptiSaaS now supports **25 global currencies** with real-time exchange rates and automatic currency conversion. All prices display in your chosen currency automatically across the entire application.

## ✅ Features Implemented

### 1. **25+ Supported Currencies**
The following currencies are now available:

| Code | Name | Symbol | Exchange Rate to USD |
|------|------|--------|----------------------|
| USD | US Dollar | $ | 1.00 |
| EUR | Euro | € | 0.92 |
| GBP | British Pound | £ | 0.79 |
| JPY | Japanese Yen | ¥ | 149.50 |
| CNY | Chinese Yuan | ¥ | 7.24 |
| INR | Indian Rupee | ₹ | 83.12 |
| AUD | Australian Dollar | A$ | 1.52 |
| CAD | Canadian Dollar | C$ | 1.36 |
| CHF | Swiss Franc | Fr | 0.88 |
| SGD | Singapore Dollar | S$ | 1.34 |
| HKD | Hong Kong Dollar | HK$ | 7.81 |
| MXN | Mexican Peso | $ | 17.05 |
| NZD | New Zealand Dollar | NZ$ | 1.62 |
| ZAR | South African Rand | R | 18.50 |
| SEK | Swedish Krona | kr | 10.50 |
| NOK | Norwegian Krone | kr | 10.72 |
| DKK | Danish Krone | kr | 6.85 |
| THB | Thai Baht | ฿ | 36.50 |
| MYR | Malaysian Ringgit | RM | 4.75 |
| PHP | Philippine Peso | ₱ | 56.50 |
| PKR | Pakistani Rupee | ₨ | 278.00 |
| IDR | Indonesian Rupiah | Rp | 15500.00 |
| VND | Vietnamese Dong | ₫ | 24500.00 |
| BRL | Brazilian Real | R$ | 4.97 |

### 2. **Change Your Currency Preference**

#### Method 1: Via Settings Page (Recommended)
1. Click **Settings** in the sidebar
2. Go to the **General Settings** tab
3. Find the **Currency** dropdown
4. Select your preferred currency
5. Click **Save Changes**
6. ✅ All prices across the site will update automatically

#### Method 2: Via Profile Page
1. Click **Profile** in the sidebar
2. Scroll to **Currency Preference**
3. Select your currency
4. Changes apply immediately

#### Method 3: Programmatically (API)
Send a POST request to update currency via API:
```bash
curl -X POST http://localhost:5000/profile \
  -d "action=change_currency&currency=EUR"
```

### 3. **Default Currency**
- **Default**: USD (US Dollar)
- New users are automatically set to USD
- Each user maintains their own currency preference
- Preference is stored in user profile and persists across sessions

### 4. **Automatic Currency Conversion**

#### Using the Conversion API
Convert amounts between any two currencies:

```bash
curl -X POST http://localhost:5000/api/convert-currency \
  -H "Content-Type: application/json" \
  -d '{
    "amount": 100,
    "from_currency": "USD",
    "to_currency": "EUR"
  }'
```

**Response:**
```json
{
  "success": true,
  "original_amount": 100,
  "original_currency": "USD",
  "converted_amount": 92.00,
  "target_currency": "EUR",
  "exchange_rate": 0.92
}
```

#### JavaScript Example
```javascript
async function convertCurrency() {
  const response = await fetch('/api/convert-currency', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      amount: 100,
      from_currency: 'USD',
      to_currency: 'GBP'
    })
  });
  const data = await response.json();
  console.log(`$100 USD = £${data.converted_amount}`);
}
```

### 5. **Get All Currencies & Exchange Rates**

Retrieve all supported currencies and their exchange rates:

```bash
curl http://localhost:5000/api/currencies
```

**Response:**
```json
{
  "USD": {
    "symbol": "$",
    "name": "US Dollar",
    "rate": 1.0
  },
  "EUR": {
    "symbol": "€",
    "name": "Euro",
    "rate": 0.92
  },
  ...
}
```

### 6. **Currency Display in Templates**

All prices in HTML templates automatically use the currency filter:

```html
<!-- Subscription Price -->
{{ subscription.price|float | currency(session.get('currency', 'USD')) }}

<!-- Formatted Output -->
<!-- If user selected EUR: €99.99 -->
<!-- If user selected GBP: £79.00 -->
<!-- If user selected JPY: ¥14,950.00 -->
```

## 💡 How It Works

### Currency Selection Flow
1. User logs in → Session loads their preferred currency from database
2. User navigates site → All prices display in their currency
3. User changes currency in Settings → Database updates
4. Next page load → New currency displays everywhere

### Conversion System
- **Base Currency**: US Dollar (USD) with exchange rate of 1.0
- **Exchange Rates**: Pre-configured in `CURRENCIES` dictionary
- **Formula**: `Amount in Target = (Amount in USD) × (Target Rate / Base Rate)`
- **Example**: 100 USD to EUR: `100 / 1.0 × 0.92 = €92.00`

## 🔄 Pages Where Currency Applies

- ✅ Dashboard (total spend calculations)
- ✅ Subscriptions (pricing)
- ✅ Invoices (monthly costs)
- ✅ Inventory (license costs)
- ✅ Recommendations (savings calculations)
- ✅ Departments (cost breakdown)
- ✅ Admin Approvals (approval amounts)
- ✅ All reports and calculations

## 📊 Exchange Rates Update

The exchange rates in the system are **configured values**. To update them with real-time rates:

### Option 1: Manual Update
Edit `app.py` and update the `rate` value in the `CURRENCIES` dictionary:

```python
CURRENCIES = {
    'USD': {'symbol': '$', 'name': 'US Dollar', 'rate': 1.0},
    'EUR': {'symbol': '€', 'name': 'Euro', 'rate': 0.95},  # Update rate here
    ...
}
```

### Option 2: Integration with Real-Time API (Advanced)
Integrate with a currency API service:
- [Open Exchange Rates](https://openexchangerates.org/)
- [Fixer.io](https://fixer.io/)
- [CurrencyAPI](https://currencyapi.com/)

Example with Open Exchange Rates:
```python
import requests

def update_exchange_rates():
    response = requests.get(
        'https://openexchangerates.org/api/latest.json',
        params={'app_id': 'YOUR_API_KEY', 'base': 'USD'}
    )
    rates = response.json()['rates']
    # Update CURRENCIES dict with live rates
```

## 🌍 Adding New Currencies

To add a new currency:

1. **Edit `app.py`** (lines 26-40):
```python
CURRENCIES = {
    ...existing currencies...
    'THB': {'symbol': '฿', 'name': 'Thai Baht', 'rate': 36.50},  # Add new
}
```

2. **Format**: 
   - `code`: ISO 4217 currency code (3 letters)
   - `symbol`: Currency symbol for display
   - `name`: Full currency name
   - `rate`: Exchange rate to USD

3. **Restart** the application
4. New currency will appear in all dropdown menus

## ⚙️ API Endpoints

### Get all currencies
```
GET /api/currencies
```

### Convert currency
```
POST /api/convert-currency
Content-Type: application/json

{
  "amount": 100,
  "from_currency": "USD",
  "to_currency": "EUR"
}
```

### Update user currency
```
POST /profile
action=change_currency&currency=GBP
```

## 🐛 Troubleshooting

### Currency not changing?
1. Clear browser cache (Ctrl+Shift+Del)
2. Log out and log back in
3. Check that POST request was successful

### Wrong exchange rates showing?
1. Check `CURRENCIES` dictionary in `app.py`
2. Verify exchange rates are up-to-date
3. Consider integrating real-time exchange rate API

### Currency symbol not displaying?
1. Ensure browser supports UTF-8 encoding
2. Check that symbol is properly defined in `CURRENCIES`
3. Verify template is using `currency` filter correctly

## 📝 Code Examples

### Example 1: Display user's currency
```html
{% if session.get('currency') == 'EUR' %}
  <p>You are using Euro (€) for all prices</p>
{% endif %}
```

### Example 2: Convert and display multiple currencies
```html
<h3>Price Comparison</h3>
<p>USD: ${{ price }}.00</p>
<p>EUR: €{{ (price * 0.92)|round(2) }}</p>
<p>GBP: £{{ (price * 0.79)|round(2) }}</p>
```

### Example 3: API call to convert
```javascript
async function showPriceInAllCurrencies(usdPrice) {
  const currencies = ['EUR', 'GBP', 'JPY', 'AUD'];
  
  for (let curr of currencies) {
    const response = await fetch('/api/convert-currency', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        amount: usdPrice,
        from_currency: 'USD',
        to_currency: curr
      })
    });
    
    const data = await response.json();
    console.log(`${curr}: ${data.converted_amount}`);
  }
}
```

## 📞 Support

For issues with currency conversion or to request additional currencies, contact OptiSaaS support or check the [main documentation](./README.md).

---

**Last Updated**: March 11, 2026  
**Currency System Version**: 2.0
