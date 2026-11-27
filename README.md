# LMB Swachhata – PWA prototype

Prototype Progressive Web App for door-to-door garbage collection fees for Lakhipur Municipal Board (₹50/month), modelled on GMC's Swachhata Sakhi scheme.

**Live:** https://rangerportal.github.io/lmb-swachhata/

- Citizen: email sign-in, registration (name, Holding No., mobile, ward, GPS location), dues, UPI payment (PhonePe / Google Pay / Paytm / any UPI app or QR), UTR-based receipts, pickup schedule, complaints
- Swachhata Sakhi: ward household list, collect via UPI QR or cash, mark pickups
- LMB Office: collection overview by ward, defaulters, complaint status

Demo accounts (password `demo123`): `ratan@demo.in`, `sakhi@lmb.demo`, `office@lmb.demo`.

> Prototype only. Data is stored in the browser; the UPI ID `lmb.demo@notreal` is a placeholder — set LMB's real merchant UPI ID in `index.html` (`const UPI`) before use. Production needs a backend and a payment gateway for verified payments.

QR generation: [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) (MIT).
