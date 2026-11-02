# 8. Data validation

| Size | Depends on | Owner | Status |
| --- | --- | --- | --- |
| S | 1 | _TBD_ | In progress |

See [Build Sections](../../docs/build-sections.md) for how this fits the rest of the build.

## Checklist

- [ ] `Customer_Tier_Required` on Account: no save without a Customer Tier
- [ ] `Reason_Required_To_Close` on Case: no close without a Case Reason (or resolution notes)
- [ ] `Email_Or_Phone_Required` on Contact: no save without an email or phone
- [ ] Bonus: duplicate rules on Account and Contact

## Watch out for

- The brief says "recommend" three validations. We build them anyway so the demo can show one firing.

## Demo moment

Try a bad save and show the error message.

## Notes and files

Put requirement notes, screenshots, and exported metadata for this section in this folder. Log every org change in the [Config Log](../../non-build/config-log/config-log.md).
