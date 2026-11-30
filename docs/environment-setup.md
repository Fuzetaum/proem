# Environment setup

This page walks you through each step to set up your own local development and running environment for this harness.

## CLI tools

All CLI tools used by Proem are set up via [`mise`](https://mise.jdx.dev/). Due to that, the only CLI tool you will need to set up yourself is `mise`, and use it to download and install all Proem's internal tooling for it to be able to be used right away.

## AI adapters

Obviously, you will need to install all CLI AI binaries needed to run your orchestrators and step agents. However, since Proem's core philosophy says all of its resources must be designed in a way they are usable by agents disregarding their adapters, you are free to install whatever CLI adapters you have access or prefer to use.

The table below shows each adapter tested for Proem and a summary of most recent information on their compatibility with this harness. We keep track of which adapter versions were reported working last time, so all Proem users know up to which version their preferred adapter works well along our harness.

| Adapter | Latest working version | Latest working test date | Latest non-working version | Latest non-working test date |
|---------|------------------------|--------------------------|----------------------------|------------------------------|
| Claude | [2.1.330](https://code.claude.com/docs/en/changelog#2-1-330) | 2026-11-27 | - | - |
| Cursor | [2026.09.15](https://cursor.com/docs/cli/changelog#sep-15-2026) | 2026-11-27 | - | - |