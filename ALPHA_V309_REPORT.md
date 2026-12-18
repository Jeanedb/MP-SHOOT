# Alpha V309 · Email feedback setup

[Download V309 ZIP](https://raw.githubusercontent.com/Jeanedb/MP-SHOOT/main/dist/MP_SHOOT_ALPHA_V309.zip) · [Standalone game](MP_SHOOT_V14_6B_309_EMAIL_ALPHA.html) · [Setup details](tools/alpha_v309/README.md)

Playtest Feedback now has a Send Report button for `jeanedbourque@gmail.com`. It forwards the tester's notes and game details through FormSubmit when the tester presses Send Report. Internet is required. The existing Download Report option saves a copy for manual email.

The form prevents duplicate submissions while sending, keeps the notes after success or failure, times out stalled requests and handles activation and offline errors. It reports service acceptance without claiming confirmed inbox delivery. Gameplay, levels, campaign saves and the practice menu are retained from V308.

![Email feedback](docs/alpha-v309/email-feedback.png)

The [client checks](docs/alpha-v309/feedback.log) passed with simulated service responses. The packaged HTML parses and matches the HTML inside the ZIP.

**Forwarding still needs activation and a live delivery check.** The workspace's network proxy denied connections to FormSubmit, so no activation email was requested here and no live delivery was verified. The email owner should submit an organizer setup test from the game, confirm FormSubmit's activation email, then submit a second test and confirm receipt. Local-file submission compatibility is also unverified. The download fallback remains available if sending fails.

V308 remains the previously verified offline distribution. This V309 build adds the email client for completing that setup.
