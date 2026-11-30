---
sidebar:
  order: 1
title: Introduction
description: What Flixer does and where to find the guides you need.
---

Flixer is a self-hosted media server for organizing and watching your own
movies, shows, and music. It scans folders you choose, builds a library, and
serves playback through a web app.

## What makes up Flixer

The self-hosted application uses the Flixer API, web app, streamer, and
indexer, plus PostgreSQL, Redis, Meilisearch, [Logger](../flixer-logger/overview), and the
updater. [AI recommendations](../flixer-ai/overview) and a TURN relay for
calls are optional Compose services. [Plugins](../flixer-plugins/overview)
are managed by Flixer, and Flixer Cloud is a separate website rather
than a dependency of the self-hosted server.

See the [ecosystem guide](../ecosystem) for all repositories and their
roles.

## Choose a guide

- **New installation:** [Quick start](./quick-start)
- **Configure or maintain a server:** [Operations](../operations/deployment)
- **Understand how services work together:** [Architecture](../architecture/overview)
- **Develop Flixer:** [Local development](./local-development)

For installation, use the official installer at
[get.flixer.dev](https://get.flixer.dev).
