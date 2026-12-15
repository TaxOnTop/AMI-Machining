# AMI Machining

Static redesign concept for AMI Machining in Hayden, Idaho. Serve the root with `python3 -m http.server 3000`. GitHub Pages can publish directly from main at / with no build step.

## Quote requests

The default flow builds an email draft to sales@wireedm.com, CCs the entered email address, and lets the customer attach drawings and send. The site stores no customer records. A copy of a sent request does not confirm AMI has received it. The customer can also copy or download the summary.

For automated delivery, set quoteEndpoint in app.js to a deployed HTTPS service. The form will switch to a direct POST and wait for a successful JSON response with `{"accepted": true}`. The service receives service, quantity, material, timing, notes, email, customer, company and phone as strings. Allow the Pages origin via CORS. Validate and rate-limit requests server-side. Use a fixed sales recipient and a verified sender. Queue an internal notification with customer reply-to and a customer receipt with AMI reply-to before acknowledging. Keep all mail credentials on the server. Configure the receipt to accept drawing attachments by reply. No email provider is provisioned here.

## Sources

Company details, equipment specifications, photographs and shop tour come from https://wireedm.com/ and its service, contact, gallery, facility and about pages. The monochrome logo is a new vector interpretation. Inter and Lucide licenses are in assets. Verify specifications, contact routing and permission to use company branding and media with AMI before an official launch.
