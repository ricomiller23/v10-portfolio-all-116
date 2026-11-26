#!/bin/bash
set -e

TO_EMAIL="$1"
TO_NAME="$2"
PACKAGE_URL="$3"
FROM_EMAIL="${4:-ricomiller@gmail.com}"

if [ -z "$TO_EMAIL" ] || [ -z "$PACKAGE_URL" ]; then
  echo "Usage: ./scripts/send_package_email.sh <recipient_email> <recipient_name> <package_url> [from_email]"
  echo "Example: ./scripts/send_package_email.sh investor@fund.com 'Arthur Pendleton' 'https://ziro-dealroom.vercel.app/p/pkg-...' 'ricomiller@gmail.com'"
  exit 1
fi

SUBJECT="CONFIDENTIAL: ZIRO Health (OTC: TWSI) — Private Diligence Room & Term Sheet"

read -r -d '' BODY << EOM || true
Dear ${TO_NAME:-Investor},

Following our discussion regarding ZIRO Health (OTC: TWSI), our 20:1 reverse split reset, and our exclusive territorial rights for sublingual peptide delivery in the UK and Ireland, I have prepared your confidential, watermarked diligence package.

Your private deal room access link:
${PACKAGE_URL}

Included Diligence Materials:
• Consumer Product Pitch Deck (Final v6)
• Institutional Investor Executive Deck & Pitch Book
• 5-Year Pro Forma Financial Model (2026–2031)
• TWSI Corporate Restructuring & Financial Audit
• Convertible Promissory Note Agreement Form ($1,000,000 Offering)

This link is cryptographically signed and configured with dynamic watermarking for your review. Please let me know if you have any questions or when you would like to connect with Chairman Gareth Sheridan and CEO Kelly Kirchhoff.

Best regards,

Eric Miller
ZIRO Health / TWSI Restructuring
${FROM_EMAIL}
EOM

echo "Transmitting diligence package via Apple Mail from $FROM_EMAIL to $TO_EMAIL..."

osascript << APPLESCRIPT
tell application "Mail"
  set theMessage to make new outgoing message with properties {subject:"$SUBJECT", content:"$BODY", visible:false}
  tell theMessage
    set sender to "$FROM_EMAIL"
    make new to recipient at end of to recipients with properties {address:"$TO_EMAIL", name:"${TO_NAME:-Investor}"}
    send
  end tell
end tell
APPLESCRIPT

echo "✓ Diligence package email dispatched successfully to $TO_EMAIL from $FROM_EMAIL!"
