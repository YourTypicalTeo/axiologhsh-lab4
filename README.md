# Κρατήσεις αιθουσών μελέτης βιβλιοθήκης

Εφαρμογή κρατήσεων αιθουσών μελέτης με λογαριασμούς χρηστών (Flask, SQLite, session cookies).

Αξιολόγηση Συστημάτων και Διεπαφών, Χαροκόπειο Πανεπιστήμιο. Φοιτητική εργασία, δεν είναι επίσημη υπηρεσία.

## Τι περιέχει

| Αρχείο | Τι κάνει |
|---|---|
| `index.html` | Αναζήτηση διαθέσιμης αίθουσας (ημερομηνία, ώρα, άτομα) |
| `kratisi.html` | Ολοκλήρωση κράτησης (μόνο για συνδεδεμένους χρήστες) και επιβεβαίωση με κωδικό |
| `kratiseis.html` | «Οι κρατήσεις μου»: πίνακας με τις κρατήσεις του συνδεδεμένου χρήστη, ακύρωση και αλλαγή ημέρας/ώρας |
| `login.html` | Σελίδα σύνδεσης χρήστη |
| `register.html` | Σελίδα εγγραφής νέου χρήστη |
| `account.js` | Διαχείριση λογαριασμού στο frontend (`/api/me`, σύνδεση, εγγραφή, αποσύνδεση, μενού χρήστη) |
| `app.js` | Λειτουργίες αναζήτησης αιθουσών, κράτησης, αλλαγής και ακύρωσης |
| `style.css` | Εμφάνιση. Τα χρώματα είναι στην αρχή (`:root`), η κεφαλίδα στην κλάση `.kefalida` |
| `server.py` | Backend σε Python (Flask) με SQLite, authentication (Werkzeug password hashing) και session cookies |
| `requirements.txt` | Οι βιβλιοθήκες που χρειάζεται ο server (`flask`) |
| `.gitignore` | Κρατά τα `bookings.db` και `cookie*.txt` έξω από το GitHub |
| `.devcontainer/devcontainer.json` | Σε νέο Codespace εγκαθιστά το Flask και ρυθμίζει το git |
| `prompts.md` | Δήλωση χρήσης ΑΙ |

Το `bookings.db` δεν περιλαμβάνεται. Φτιάχνεται (ή ενημερώνεται με migration για τη στήλη `user_id`) την πρώτη φορά που τρέχει ο server.

## Πώς το τρέχω στο Codespace

```bash
export SECRET_KEY="$(python3 -c 'import secrets; print(secrets.token_hex(32))')"
pip install -r requirements.txt
python3 server.py
