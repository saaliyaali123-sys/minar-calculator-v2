# Minar – Price Calculator

A web-based price calculator developed to simplify wholesale snacks price calculations and customer bill generation. Bills can be downloaded as a PDF or sent to a customer on WhatsApp with one tap.

![Calculator](screenshots/calculator.png)

![Bill](screenshots/bill.png)

## About the Project

Minar Price Calculator helps calculate product prices based on customer order quantities. Enter the price and quantity for each product, add chips by type, and generate a bill with the total order amount and customer details. The bill is shown in Tamil product names, so it can be handed to the customer directly.

## What makes it different from a normal calculator

- **Tamil product names** – headings and the bill use Tamil names (ஒட்டுமாவு, தம்மடை, அதிரசம், சிப்ஸ், பஞ்சு மிட்டாய், கைசுத்து முறுக்கு, அம்பல் முறுக்கு, அச்சு முறுக்கு).
- **Price guide on every product** – the retail price (for example `1 Packet - Rs.80`) is shown under the name; type the desired price and quantity and press RESULT.
- **Units where needed** – a unit dropdown for products sold in more than one unit; products sold only in packets have no dropdown.
- **Fraction quantities** – type `1/2` or `1/4` kg for Otumavu.
- **Chips by type** – pick a type from the dropdown, enter price and quantity, then press **+** to add it to the bill.
- **Instant sales bill** – customer name, date, item list and total, ready to show the customer.
- **Share the bill as PDF** – the **WHATSAPP** button makes a PDF and opens the phone's share menu, where WhatsApp can be chosen. The **DOWNLOAD** button saves the PDF.
- **Mobile and tablet friendly** – on phones, the RESULT button and the amount sit together in the last row of every product. Tablet layout is used up to 1200px width.
- **Works like an app** – can be installed on a phone.

## How to use

1. Enter the price and quantity for each item and press **RESULT** (chips: choose a type, enter price and quantity, then press **+**).
2. Press **TOTAL** to see the running total.
3. Add the customer's name and date, then press **GET BILL**.
4. In the bill, press **WHATSAPP** to share the PDF (choose WhatsApp in the share menu), or **DOWNLOAD** to save it.
5. Close the bill (❌) and confirm with **OK** to clear everything for the next order.

### Notes about sharing

- The PDF is made with [html2pdf.js](https://github.com/eKoopmans/html2pdf.js), loaded from the internet, so internet is needed the first time the PDF is made.
- The share menu works on phones (Android Chrome, iPhone Safari) when the site is opened over `https://` (for example the Netlify link). On a computer, or if sharing is not allowed, the PDF is downloaded instead and can be attached in WhatsApp manually.
- The PDF file name is `Minar-Bill-<name>-<date>.pdf`.

## Technologies Used

- HTML5
- CSS3
- JavaScript (Vanilla JS)
- html2pdf.js (PDF creation)
- Web Share API (sending the PDF to WhatsApp)

## Project Structure

```
minar project/
├── index.html
├── index.css
├── index.js
├── manifest.json
├── README.md
├── icons/
│   ├── icon-192.png
│   └── icon-512.png
└── screenshots/
    ├── calculator.png
    └── bill.png
```

## Live Demo

[View Minar Price Calculator](https://minar-calculator.netlify.app/)

## Purpose

Built to reduce manual calculation work and mistakes while taking customer orders, and to make sending the bill to the customer quick.
