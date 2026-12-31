# HomeControl Pro

HomeControl Pro is my native Sailfish OS client for coordinating everyday tasks at home. The Qt/QML interface brings a shared calendar, task states and a shopping list together. The client also integrates chat, recipes and Jellyfin playback.

[Deutsch · Lokale Demo nachbauen und einen fehlgeschlagenen Abruf testen](Nachbau.md)

The exercise uses synthetic data and runs locally. It illustrates the interaction pattern independently of the native app and private backend.

## Screenshots

| Calendar | Tasks | Shopping list |
| :---: | :---: | :---: |
| <img src="week.png" alt="Calendar showing upcoming events" width="220"> | <img src="tasks.png" alt="Task list showing open, review and completed states" width="220"> | <img src="shopping.png" alt="Shopping list with items to buy and checked-off items" width="220"> |

## What I worked on

- Calendar views for browsing dates and editing entries, with separate task and shopping views.
- Authenticated background notifications and an in-app update check for packaged builds.
- Preserving previously loaded tasks, chats and recipes during temporary connection failures. The client offers a retry and refreshes stale data when it returns to the foreground or connectivity becomes available.

## Case study · Recovering from a failed refresh

When a user switches weeks in the meal planner and the request fails, showing the new dates with the previous week's meals would be misleading. In Sailfish OS build **0.26.0-1**, the planner keeps the last successfully loaded week and its meals together until it can load the requested week.

| Situation | Client behavior |
| --- | --- |
| A refresh fails on the home screen, in chat or in recipes | Keep the last loaded content visible and offer a retry. |
| Connectivity returns or the app comes back to the foreground | Refresh stale content on the visible page. |
| Several refresh events arrive together | Combine overlapping requests to avoid duplicate work. |

### How I checked it

VM regression tests covered simulated HTTP 503 responses, overlapping requests, revoked permissions, chat drafts, calendar events, recipes and push notifications. In ten simulated runs per version, load times were comparable to 0.25.2. Switching between Wi-Fi and mobile data and testing the system keyboard still require a physical device.

## Related Android development

The HomeControl 3.0 roadmap also covers a separate Android app. One development milestone focuses on comparing grocery prices when pack sizes differ. A lower unit price can still mean a higher total if the shopper has to buy an extra pack.

- **Local checks:** 21 tests passed for retrieval and calculation, including whole-pack rounding, unit conversion, offer dates and unavailable providers.
- **Data isolation:** PostgreSQL tests used two test households to check that manual prices and product mappings stayed separate.
- **Release status:** These results describe development tests. The Android workflow still needs end-to-end validation before release.

## Related work

[Jolla Build Factory](https://github.com/Shanomac88/jolla-build-factory) documents the separate workflow for building and validating native Sailfish RPM packages. [Portfolio](https://github.com/Shanomac88)
