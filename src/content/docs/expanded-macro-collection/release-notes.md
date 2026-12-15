---
title: "Release notes"
app: "expanded-macro-collection"
order: 8
description: "Every Expanded Macro Collection release, newest first, with the macros and fixes that shipped in each version."
# Migrated from Confluence. Kept so a page can be traced back to its origin.
sourcePageId: "584810516"
sourceTitle: "EMC - Release Notes"
---

## Version 2.4.0

**Release Date:** December 2026

### Governance and compliance

- **Sign-off and Acknowledgement:** the Acknowledgements tab loads every sign-off in the space when you select Load sign-offs, with no record limit, and splits the CSV into parts of 5,000 rows. If loading stops, Continue picks up where it stopped.
- **Sign-off and Acknowledgement:** moving a page to the trash keeps its sign-offs, so a restored page keeps its audit trail. They are deleted when the page is deleted permanently.
- **Sign-off and Acknowledgement:** the macro no longer reads the whole roster on every view: it reads your own sign-off and the page's counts. Editors load the roster on request, 500 signers at a time. Signing the same version again keeps the original record and time.
- **Audit CSV:** a cell that starts with =, +, -, @, a tab or a carriage return is neutralised, so a name or title can never run as a spreadsheet formula.

### Security

- Every Space Settings action that loads sign-offs or usage, or changes anything, checks on the server that you administer the space.
- The space of a sign-off, status or classification now comes from Confluence's signed context, never the browser, so a sign-off can no longer be filed under another space.

### Reports and indexing

- **Status Rollup and Stale Content:** subtree scopes include pages at every depth, so counts can rise.
- **Status and classification migrations** keep going past 500 pages, report the real totals, and say how many pages could not be moved.
- **Referenced By and Related Pages:** the link index updates only what changed, keeps a link when a title lookup fails, and retries a failed write instead of dropping the link.

## Version 2.0.0

**Release Date:** June 2026

Initial public release of Expanded Macro Collection for Confluence Cloud: 13 macros behind one app, all built on UI Kit and eligible for Runs on Atlassian.

### Governance and compliance

- **Sign-off and Acknowledgement:** acknowledgement of the current version with an editor-only roster and a space-wide audit CSV.
- **Page Classification Banner:** per-page data classification shown as a banner, stamped into PDF and Word exports, with a space-wide rollup and bulk re-classify.
- **Content Visibility:** restrict who can see a block of content (creator, specific users, and space roles).

### Navigation and discovery

- **Referenced By:** permission-aware, cross-space backlinks.
- **Related Pages:** related content via link co-citation and direct inbound links.
- **Numbered Headings:** auto-numbered headings on view and in export, plus a page-action to number a page's real headings.

### Admin reporting

**Status Rollup Report** and **Stale Content Report** dashboards.

**Advanced Children Display** and the **Page Metadata Card**.

### Authoring

**PDF Page Divider**, **Page Status Badge**, and **Review Reminder**.

### Platform

A multi-tab Space Settings page (Page Status, Classification, Acknowledgements, PDF Page Divider Setup).

A self-maintained link index kept current by page-event triggers and a daily reconcile.

Full data cleanup on uninstall and on page removal. No outbound network calls.
