# Launch Kit

Everything you need to roll the app out to the team.

## Materials needed

- [ ] Short link to the app (bit.ly or similar)
- [ ] QR code image
- [ ] Presentation 1: Employees guide (PPTX → export PDF)
- [ ] Presentation 2: Supervisors / HR guide (PPTX → export PDF)
- [ ] Launch message (WhatsApp, email, or Slack) — see `assets/launch-messages.md`
- [ ] A designated internal support contact

## Rollout phases

### Phase 1: HR demo (Day 0)

Run a 30-45 min session with HR to:
- Show the full flow (create leave → approve from email → see in Sheet)
- Explain the architecture (no coding; just Google Sheets + AppSheet)
- Walk through `references/deployment-checklist.md` items
- Load the first batch of employees into the Sheet together

**Deliverables for this session:**
- Presentation 2 (Supervisors/RRHH) open on screen
- The Sheet opened in another tab for hands-on demo
- The app open in preview

### Phase 2: Supervisor training (Day 1-3)

Short 15-min sessions with each supervisor (or one group session):
- Show how they receive the email
- Show how Approve/Reject works (from Gmail and from app)
- Answer their questions

### Phase 3: Pilot with 2-3 employees (Day 3-5)

Pick 2-3 volunteers — ideally tech-friendly ones — and have them:
- Install the app on their phone
- Submit a test leave or vacation request
- Wait for the approval email
- See the confirmation

Collect feedback. Fix any issues.

### Phase 4: Full rollout (Day 5-7)

Send the launch message to the entire team. Options:
- WhatsApp group of the company
- All-hands email
- Slack / Teams channel announcement

Include:
- The link
- Phone installation steps
- Contact for questions

### Phase 5: First-week support (Days 7-14)

Be available for questions. Common ones:
- "I can log in but don't see anything" → they're not in Empleados; add them
- "I don't receive the email" → check spam; check their email is correctly in Empleados
- "I uploaded the certificate but it shows empty" → wait 30 seconds, the file syncs to Drive
- "Can I edit a request after sending?" → no, they need to cancel (via HR) and resubmit

## Training videos (optional)

If you have the bandwidth, record 2 short Loom videos:

1. **Employee onboarding (1-2 min):** how to log in, load a leave, check status
2. **Supervisor onboarding (1-2 min):** how to receive and approve

Upload to YouTube (unlisted) or Drive and share the link in the launch message.

## Launch day checklist

Morning of launch:
- [ ] Sheet populated with all employees
- [ ] Roles table populated with supervisors/HR
- [ ] Verified app loads for a sample employee
- [ ] Verified email arrives when creating a leave
- [ ] Short link tested
- [ ] QR code tested
- [ ] Presentations exported as PDF
- [ ] Support contact confirmed available

## Success metrics (to track for v2 planning)

Track these for the first month:

- Number of leaves submitted
- Average time from leave submission to approval (hours)
- % of requests approved from email vs. from app
- Number of support tickets received
- Employee satisfaction (1-5 quick survey after first use)

If average approval time > 24h, the bottleneck is in the approval step — consider follow-up reminders.

If most approvals happen from email, Gmail integration is delivering value.

## v2 enhancements (for after 1-3 months of use)

Once the v1 is stable and people are using it, consider:

- **Metrics dashboard:** add a view with "leaves per month", "who has the most vacation days pending", etc.
- **Calendar view:** visualize approved vacations on a calendar so teams can plan around absences
- **Push notifications:** in addition to email
- **Export reports to PDF:** one-click report for HR
- **E-signature on certificates:** attach a digital signature when uploading

All these are buildable in AppSheet without much more complexity.

## Documentation to hand off

When the build is done and stable, deliver to HR:

- Link to the Google Sheet (edit access)
- Link to AppSheet editor (edit access or "read-only" for non-technical HR)
- This skill folder as the "user manual"
- Support contact

That way HR can maintain employees/roles without you.
