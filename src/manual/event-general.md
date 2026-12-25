---
layout: base.njk
title: Event General page
eyebrow: Manual
intro: Set up an event, manage its status and decide when to share it with riders.
nav: Event General page
group: Manual
order: 75
updated: 25 December 2026
permalink: /manual/event-general/
---

The **General** page is where you set up the essentials of an event: what it is, when it takes place, how many riders may take part, and whether the information is ready to share.

Sports directors and administrators can use this page. Riders see the event through its other pages, not through General.

## Open General

To edit an existing event:

1. Open **Calendar** and select the event.
2. Choose **General** in the event navigation. On a smaller screen, open **Event menu** and choose **General**.

To start a new event, choose **New event** on the Calendar. Fill in the General page and save it before moving on to the other event pages or adding an external reference.

## Enter the event basics

Under **Event basics**, enter the information that helps your team recognise the event:

<figure class="figure w-100">
  <img src="/assets/images/event-general-basics.png" class="figure-img img-fluid rounded border" alt="Event basics for the fictional River Valley Race">
  <figcaption class="figure-caption">Event basics for the fictional River Valley Race.</figcaption>
</figure>

- **Name:** Give the event a clear name, such as **River Valley Race**.
- **Country:** Enter the country where it takes place. You can choose from the suggestions or type a value.
- **Type:** Choose the kind of event from your team's list.
- **Category:** Choose a category if one applies, for example **UCI 1.1**.
- **Start date – End date:** Enter the event dates. For a one-day event, use the same day for both. River Valley Race, for example, takes place on **18 April 2027**.
- **Website:** Add the event's website if you have one. It then appears as a link on the event overview.

The name, type and start date are required. If VeloDS reports a problem when you save, correct the information and try again.

## Set the event rules

The **Event rules** describe the number of participants the organizer allows your team to enter. They are not a list of the riders you have selected.

- **Minimum enrolment:** The smallest number the organizer allows.
- **Maximum enrolment:** The largest number the organizer allows.

For example, if the organizer accepts between four and six riders, enter **4** and **6**. If exactly six must be entered, set both values to **6**. Check the organizer's rules before entering these numbers.

<figure class="figure w-100">
  <img src="/assets/images/event-general-rules.png" class="figure-img img-fluid rounded border" alt="Event rules showing a minimum of four and a maximum of six">
  <figcaption class="figure-caption">The organizer allows between four and six riders in this example.</figcaption>
</figure>

Choose **Selection** in the event navigation to add the actual riders, reserves, staff and resources. Setting the enrolment numbers does not select anyone. See the [Selection guide]({{ '/manual/event-selection/' | url }}) for details.

## Add notes for the whole event

Use **Notes** for information that applies to the event as a whole. For example, you might note that the team's final arrangements are still being checked.

The note appears on the event overview when it has content. Use the other event pages for details such as race information, accommodation, actions and files.

## Understand the three status switches

The switches under **Status** answer different questions. Turning on one does not automatically mean the others should be on too.

| Switch | When to use it |
| --- | --- |
| **Confirmed** | Turn this on when the organizer has confirmed the team's participation. Until then, leave it off so the team can see that participation is not yet confirmed. |
| **Release to riders** | Turn this on when the selection and event details are ready to share with riders. Save the change, then use **View as rider** on the overview to check the rider-facing view. |
| **Final version sent to organizer** | Turn this on as an internal marker after the final version has been sent to the organizer. It is not the switch for releasing information to riders. |

For example, the organizer may confirm River Valley Race while you are still arranging the line-up. You can mark the event **Confirmed** and leave **Release to riders** off until the details are ready. Later, mark the final version as sent only after you have sent it to the organizer.

Changing a switch on the form is not enough: choose **Save** to keep the change.

<figure class="figure w-100">
  <img src="/assets/images/event-general-status-references.png" class="figure-img img-fluid rounded border" alt="Status switches and the References section for River Valley Race">
  <figcaption class="figure-caption">Status and references for the fictional event.</figcaption>
</figure>

In this example, participation is confirmed and the details are released to riders. The final version has not yet been marked as sent to the organizer.

## Link an external race

The **References** section lets you link an event to a UCI race or, when available for your team, a VeloViewer race. An external reference is optional. Save a new event first; the linking controls become available after it has been saved.

### Link a UCI race

1. Under **References**, choose **Add** next to **UCI**.
2. Set the filters that help you find the race, then choose **Search**. Check the date filter if the race you want does not appear.
3. Select the matching race and choose **Link race**.

Check the race name, date, class, category and country before linking. If you do not want to link a result, choose **Cancel**.

### Link a VeloViewer race

1. If **VeloViewer** is shown under **References**, choose **Add** next to it.
2. Search the available races, select the matching race and choose **Link race**.

VeloViewer is shown when the team's connection is available. If no races appear, check the connection and the races available to the team.

### Refresh or unlink a reference

Once a source is linked, its row shows **Linked** and provides refresh and unlink controls.

- **Refresh** asks for confirmation before regenerating event information from the linked source. This can change event data. Save your own edits first, then check the event details after refreshing.
- **Unlink** asks for confirmation before removing the connection to that source.

Linking, refreshing and unlinking are separate actions from saving the General form. Check the result shown by VeloDS before continuing.

## Save and move on

Choose **Save** at the top of the page. For a new event, saving creates it and opens its General page. You can then use the event navigation to add the people, race information and other arrangements.

If you try to move to another page with unsaved edits, VeloDS asks what to do:

- **Save and leave** saves your edits before leaving.
- **Discard** leaves without keeping those edits.
- **Keep editing** stays on the page.

If saving fails or validation needs attention, resolve the problem before leaving.

## A practical order for River Valley Race

1. Create the event with its name, type and date. Add the country and category when known.
2. Enter the organizer's minimum and maximum enrolment and save.
3. Use **Selection** and the other event pages to prepare the line-up and arrangements.
4. Mark **Confirmed** when the organizer confirms participation.
5. When the information is ready for riders, turn on **Release to riders** and save. Check the result with **View as rider** on the overview.
6. After sending the final version to the organizer, mark **Final version sent to organizer** and save.

The order of confirmation, preparation and sending can vary. Use each switch to reflect what has actually happened.
