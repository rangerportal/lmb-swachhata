# LMB Swachhata – PWA prototype

Prototype Progressive Web App for door-to-door garbage collection fees for Lakhipur Municipal Board (₹50/month), modelled on GMC's Swachhata Sakhi scheme.

**Citizen / Sakhi / Commissioner / Office app:** https://rangerportal.github.io/lmb-swachhata/

**Worker app:** https://rangerportal.github.io/lmb-swachhata/worker/

- Citizen: email sign-in, registration (name, Holding No., mobile, ward, GPS location), dues, UPI payment (PhonePe / Google Pay / Paytm / any UPI app or QR), UTR-based receipts, pickup schedule, complaints
- Swachhata Sakhi: ward household list, collect via UPI QR or cash, mark pickups
- Worker app (separate PWA): worker login, daily pickup register per home (collected / not available, mark all), month calendar with completion %, house-wise monthly summary, submit month as completed (locks register; office can reopen)
- Ward Commissioner: own-ward dashboard, homes and dues, complaint status
- LMB Office (full admin): overview by ward, add/edit/delete households and mark cash paid, create/disable/reset/delete logins for commissioners, Sakhis, office staff and citizens, manage wards and commissioner names, set monthly fee and UPI ID, complaints

Demo accounts (password `demo123`): `ratan@demo.in`, `sakhi@lmb.demo`, `wc1@lmb.demo`, `office@lmb.demo`; workers `worker1@lmb.demo`, `worker2@lmb.demo`. LMB Office creates worker logins under Logins → Create login → Worker.

Both apps share `data.js` and the same browser storage, so on one device the office sees worker progress immediately.

> Prototype only. Data is stored in the browser; the UPI ID `lmb.demo@notreal` is a placeholder — set LMB's real merchant UPI ID in Settings (LMB Office login) before use. Production needs a backend and a payment gateway for verified payments.

QR generation: [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) (MIT).
