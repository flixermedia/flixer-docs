---
sidebar:
  order: 1
title: Flixer backend
description: What the Flixer API does and how to configure it.
---

The Flixer backend is the center of the platform. It manages accounts,
settings, libraries, the media catalog, playback authorization, and the admin
API. It stores application data in PostgreSQL and coordinates with the
streamer and indexer.

## What it handles

- **Accounts and access:** passwords, sessions, passkeys, roles, and API keys.
- **Libraries and catalog:** media roots, library definitions, indexed items,
  and network shares.
- **Playback:** checks user access, issues playback tokens, and stores watch
  progress. The streamer delivers the media itself.
- **Administration:** users, devices, scans, service status, logging, and
  optional features.

## Configure and operate

The standard installation configures the backend through the setup wizard and
admin dashboard. For deployment-level settings, see
[Configuration](./configuration). Useful operator guides:

- [Authentication](./authentication)
- [Sign in with Flixer](./connected-apps)
- [Libraries and media](./libraries-and-media)
- [Playback and history](./playback-and-history)
- [Real-time updates](./realtime)
- [Flixer Logger](../flixer-logger/overview)
- [Plugins](../flixer-plugins/overview)
- [AI recommendations](../flixer-ai/overview)
- [Optional payments](./payments/overview-and-concepts)

The API source and release-specific setup are maintained in the
[Flixer repository](https://github.com/flixermedia/flixer).
