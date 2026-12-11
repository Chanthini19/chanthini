# Nodemailer contact form prompt

Do this after your portfolio UI is working.

## Setup

1. Turn on **2-Step Verification** for your personal Gmail.
2. Create an App Password at https://myaccount.google.com/apppasswords
3. Add these lines to `.env.local` in the project root (remove the spaces from the password):

   ```bash
   GMAIL_USER=you@gmail.com
   GMAIL_APP_PASSWORD=your16characterpassword
   ```

Never paste the password into the agent chat or push it to GitHub.

## Prompt

````text
Make the contact form on my portfolio send messages to my Gmail using Nodemailer.

SERVER
- Install nodemailer, and @types/nodemailer as a dev dependency.
- Create app/api/contact/route.ts (POST) on the Node.js runtime.
- Read GMAIL_USER and GMAIL_APP_PASSWORD from process.env. They must never reach the browser. Do not create or print .env.local; I have already made it.
- Validate on the server: name (2 to 80 characters), a valid email, message (10 to 2000 characters). Remove line breaks from name and email.
- Send from GMAIL_USER to GMAIL_USER, with the visitor's email as replyTo.
- Send plain text containing the name, email and message. Await sendMail before responding.
- Add a hidden honeypot field. If it is filled, report success but send nothing.
- Return clear errors without exposing server details.

UI
- Reuse the existing form design.
- Show inline field errors, a sending state, and success and failure messages.
- Prevent double submit. Clear the form only after success.

Do not change other sections. Run npm run build, fix errors, and tell me how to test it.
````

## Test

Restart `npm run dev` after editing `.env.local`.

- [ ] A test message arrives in your inbox
- [ ] Replying to it goes to the visitor's email
- [ ] An empty or wrong email shows an error
