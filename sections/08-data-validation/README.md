# 8. Data validation

| Size | Depends on | Owner | Status |
| --- | --- | --- | --- |
| S | 1 | Bridger | Tested |

See [Build Sections](../../docs/build-sections.md) for how this fits the rest of the build.

## Checklist

- [x] `Customer_Tier_Required` on Account: no save without a Customer Tier
- [x] `Reason_Required_To_Close` on Case: no close without a Case Reason
- [x] `Email_Or_Phone_Required` on Contact: no save without an email or phone
- [x] Bonus: duplicate rules on Account and Contact (alert, not block)

## Watch out for

- The brief says "recommend" three validations. We build them anyway so the demo can show one firing.

## Demo moment

Try a bad save and show the error message.

## Test results (2026-11-19, rolled back)

| Test | Result |
| --- | --- |
| Save an Account with no Customer Tier | Blocked: "Select a Customer Tier (High, Medium, or Low) before saving." |
| Close a Case with no Case Reason | Blocked: "Select a Case Reason before closing this case." Closing with a reason works |
| Save a Contact with no email or phone | Blocked: "Enter an email address or a phone number for this contact." |
| Create a second "Acme Corp" | Flagged: "This looks like an existing account. Check before saving." |
| Create a duplicate Contact | Flagged: "Use one of these records?" |

Watch out: the Account rule checks Customer Tier, but routing uses Customer Priority. An account with Priority High and no Tier is blocked, and Priority Low with Tier High is allowed. See section 3, "Open issues".

## Notes and files

Put requirement notes, screenshots, and exported metadata for this section in this folder. Log every org change in the [Config Log](../../non-build/config-log/config-log.md).
