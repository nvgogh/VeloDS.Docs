---
layout: base.njk
title: Settings
eyebrow: Manual
intro: Find your profile, team setup and localization information.
nav: Settings
group: Manual
order: 170
updated: 28 December 2026
permalink: /manual/settings/
---

## Your account

Open the account menu using your initials in the top bar:

- Choose **Profile** to update your own contact, emergency, medical and racing information or manage your files. See [Members]({{ '/manual/members/' | url }}#edit-a-profile) for the profile sections. Changing your email also changes your login name.
- Choose **Switch team** to work with another team when available. Check the team name in the top bar before editing information.
- Use the theme option to change the appearance, or choose **Sign out** to end your session.

## Open team settings

Administrators can open the account menu and choose **Edit Team**. The page has **General**, **Connections**, **Roles** and **Files** tabs. Check the selected team before making changes.

## General team information

On **General**, update the team name, description or category, then choose **Save**. The category is also used as an initial filter when searching the UCI calendar. If you leave with unsaved changes, review the warning before continuing.

## Team logo

On **General**, the **Team logo** section lets administrators add, replace or remove the logo used in generated event PDFs. The editor accepts PNG, JPEG or WebP images up to 2 MiB and 2000 × 1000 pixels. Uploading or deleting a logo is immediate and separate from **Save**.

See [Team logo and PDFs]({{ '/manual/team-logo/' | url }}) for the complete workflow, the recommended 2:1 image ratio and the VeloDS fallback.

## VeloViewer connection

On **Connections**, VeloDS shows whether VeloViewer is connected. Choose **Edit** to enter or update the VeloViewer team ID and API token, then choose **Ok**. Ask VeloViewer for these details if needed. **Delete** removes the connection after confirmation.

Treat the token as a credential. Never put it in screenshots, public documentation or messages. Confirm the connection details with the person responsible before changing or removing them.

## Team roles

On **Roles**, the list shows the available team roles and their order. These are role definitions, not the roles assigned to a particular member.

1. Choose **New Role** to add a role, or use the edit icon next to an existing role.
2. Enter the name. Where available, set its order from 0 to 9 and whether it is excluded from the spreadsheet.
3. Choose **Ok** and check the role in the list.

New roles are staff roles. The order and spreadsheet settings are available for staff roles; some built-in roles have controls that cannot be changed. Assign roles to individuals from their [member profile]({{ '/manual/members/' | url }}#change-a-member-s-roles).

### Archive a staff role

When staff role archiving is available:

1. On **Roles**, choose the archive action next to the staff role.
2. Under **Replacement staff role (if needed)**, choose another available active staff role from the same team if members are assigned to the role. They are transferred to the replacement, so each member retains at least one role. No replacement is required for an unused role.
3. Choose **Archive** to confirm, or cancel to leave the role unchanged.

The dialog does not check in advance whether members are assigned. If a replacement is required but none is selected, archiving can be rejected with an error; choose a replacement and try again. The last active staff role cannot be archived. Create another staff role first if needed.

After successful archiving, the role no longer appears in active role choices. Existing calendar references and historical role names are preserved.

## Team files

On **Files**, use the download icon to retrieve a file. To add files, choose **Open file picker** or drop them into the upload area, then choose **Upload**. **Clear** removes the current selection. To remove a file from the team, use its delete icon and confirm.

The upload limit is **30 MB per file**. Uploads and deletions are separate from the **Save** button for General team information. Team files are separate from files attached to an individual member or event.

## System settings

The **System settings** page shows the current browser session's culture, UI culture and number separators. It is a read-only diagnostic view, not a form for changing team settings.

If an expected option is missing, check the selected team and your role, then refresh or sign in again. For further help, contact the VeloDS team through [velods.com]({{ site.websiteUrl }}).
