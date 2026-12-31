# HomeControl Pro

HomeControl Pro is my native Sailfish OS client for coordinating everyday tasks at home. The Qt/QML interface brings a shared calendar, task states and a shopping list together. The client also integrates chat, recipes and Jellyfin playback.

## What I worked on

- Calendar views for browsing dates and editing entries, with separate task and shopping views.
- Authenticated background notifications and an in-app update check for packaged builds.
- Preserving previously loaded tasks, chats and recipes during temporary connection failures. The client offers a retry and refreshes stale data when it returns to the foreground or connectivity becomes available.

## Verification

The 0.26.0 regression checks exercised HTTP 503 responses, request coalescing, revoked permissions and chat drafts, as well as calendar, recipe and push behavior. The comparison used simulated API responses. Real network transitions and keyboard behavior require an on-device check.

## Related work

[Jolla Build Factory](https://github.com/Shanomac88/jolla-build-factory) documents the separate workflow for building and validating native Sailfish RPM packages. [Portfolio](https://github.com/Shanomac88)
