// Reset the team org after a demo rehearsal.
// Run from the repo folder:  sf apex run -o vsg -f non-build/demo-script/reset-after-rehearsal.apex
// It undoes what the demo changes and leaves the seeded data (2026-11-29) alone.
// Seeded demo cases were all created before this time; anything later is rehearsal debris.
DateTime seededBefore = DateTime.newInstanceGmt(2026, 11, 29, 2, 55, 0);

// 1. Unlink every case from P-14, so the Act 3 sweep has the full camera wave again.
List<Case> linked = [SELECT Id FROM Case WHERE Known_Issue__r.Name = 'P-14'];
for (Case c : linked) c.Known_Issue__c = null;
update linked;

// 2. Close the cases the rehearsal emails created (Act 1 camera email, Act 2 billing email).
List<Case> debris = [SELECT Id FROM Case WHERE CreatedDate > :seededBefore AND IsClosed = false];
for (Case c : debris) { c.Status = 'Closed'; c.Reason = 'Other'; }
update debris;

// 3. Reopen Northwind's "Threat Reports tab is missing" and remove the agent's resolution note.
Case nw = [SELECT Id FROM Case WHERE Subject = 'Threat Reports tab is missing' LIMIT 1];
delete [SELECT Id FROM CaseComment WHERE ParentId = :nw.Id AND CreatedDate > :seededBefore];
update new Case(Id = nw.Id, Status = 'New', Reason = null);

// 4. Remove what Case Assist created: follow-up and renewal Tasks, the workaround post, AI log rows.
List<Task> tasks = [SELECT Id FROM Task WHERE CreatedDate > :seededBefore AND (Subject LIKE 'Confirm P-14%' OR Subject LIKE 'Renewal:%')];
delete tasks;
List<FeedItem> posts = new List<FeedItem>();
for (FeedItem f : [SELECT Id, Body FROM FeedItem WHERE CreatedDate > :seededBefore AND ParentId IN (SELECT Id FROM CollaborationGroup WHERE Name = 'Support and Field Ops')]) {
    if (f.Body != null && f.Body.contains('Known issue')) posts.add(f);
}
delete posts;
List<AI_Action_Log__c> logs = [SELECT Id FROM AI_Action_Log__c WHERE CreatedDate > :seededBefore];
delete logs;

System.debug('Reset: unlinked ' + linked.size() + ', closed ' + debris.size() + ' rehearsal cases, removed ' + tasks.size() + ' tasks, ' + posts.size() + ' posts, ' + logs.size() + ' log rows; Northwind reopened.');
