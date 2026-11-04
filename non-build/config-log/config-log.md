# Config Log

Every change to the team org gets a row, whether it was deployed from this repo or clicked in Setup. Whoever tests the change fills in **Reviewed By**. This matches the layout on slide 17 of the Cognizant kickoff deck, and we can export it to a spreadsheet for the presentation.

| Component Type | Component or Record Name | Brief Explanation of Change | Changed By | Changed On | Reviewed By |
| --- | --- | --- | --- | --- | --- |
| Account Records | Acme Corp, Summit Freight, Northwind Logistics, Brightline Health, Cedar Manufacturing, Pinecrest Dental | Created six sample customers with Customer Priority set (2 High, 3 Medium, 1 Low). Names follow the demo cast, with Pinecrest Dental added as the Low customer. | Brenden Vollmer | 2026-11-03 | |
| Contact Records | Dana Reyes, Marcus Hale, Priya Nair, Tom Okafor, Elena Vasquez, Sam Whitlock | Created one contact per sample account. Dana Reyes and Sam Whitlock have real test emails so Email-to-Case can match the sender; the other four have no email yet. | Brenden Vollmer | 2026-11-03 | |
| Queue | High Priority Cases | Created Case queue for High priority customers. Member: Brenden Vollmer. | Brenden Vollmer | 2026-11-03 | |
| Queue | Medium Priority Cases | Created Case queue for Medium priority customers. Member: Brenden Vollmer. | Brenden Vollmer | 2026-11-03 | |
| Queue | Low Priority Cases | Created Case queue for Low priority customers. Member: Brenden Vollmer. | Brenden Vollmer | 2026-11-03 | |
| Picklist Value | Case Origin: Email - Premium | Added value so cases from the premium address can be identified, routed, and reported on. | Brenden Vollmer | 2026-11-03 | |
| Org Setting | Email-to-Case | Enabled Email-to-Case and On-Demand Service. Email threading tokens were switched on with it. | Brenden Vollmer | 2026-11-03 | |
| Routing Address | Premium Support | Created and verified premium address. Sets Priority High, Origin Email - Premium, and Owner High Priority Cases. Accept Email From is limited to brendenjvollmer@gmail.com for testing. | Brenden Vollmer | 2026-11-03 | |
| Case Assignment Rule | VSG Case Routing | Created and activated, replacing Standard. Entry 1 sends Email - Premium cases to the High queue. Entries 2 to 4 route by Account Customer Priority to the High, Medium, and Low queues. | Brenden Vollmer | 2026-11-04 | |
| Page Layout | Case Layout | Case Assignment Checkbox set to show on the edit page and be selected by default, so hand-created cases run the assignment rule. | Brenden Vollmer | 2026-11-04 | |
| Case Assignment Rule | VSG Case Routing | Added entry 5 with no criteria, sending any case that matches nothing above it, such as an unknown sender, to the Low queue. | Brenden Vollmer | 2026-11-04 | |
| Routing Address | General Support | Created and verified general address for all customers. Sets Priority Low and Origin Email, accepts any sender, and leaves the queue to VSG Case Routing. | Brenden Vollmer | 2026-11-04 | |
