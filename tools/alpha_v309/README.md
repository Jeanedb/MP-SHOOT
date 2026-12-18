# Alpha V309 · Email feedback

The feedback form has a Send Report button addressed to `jeanedbourque@gmail.com` through the FormSubmit AJAX service. The user chooses to send their notes and the existing diagnostic details. Download Report remains available, including while a request is pending. No Gmail password or API secret is embedded in the HTML.

Sending requires internet. FormSubmit requires the email owner to activate forwarding. The Cloud environment rejected connections to `formsubmit.co` at its network proxy, including after a network permission grant. No live request or activation email was sent from this workspace. Live forwarding, the activation response and file-origin CORS behavior remain unverified.

To complete activation, open the V309 game, choose Playtest Feedback, describe an organizer setup test and choose Send Report. Check `jeanedbourque@gmail.com`, including Spam, for FormSubmit's activation email and confirm it. Send another test and confirm receipt. Until that succeeds, keep using Download Report and manual email. If the form cannot send from the local file, the report stays in the form and can be downloaded.

```sh
python3 tools/alpha_v309/build.py
node tools/alpha_v309/tests/feedback.cjs
```

The builder checks the retained V308 digest, appends the email integration, updates build labels and packages the game with updated tester guides. The tests intercept the service and simulate accepted, activation-required, HTTP failure, network failure and offline responses. They check duplicate suppression and the download fallback. These tests verify the client behavior, not email delivery.
