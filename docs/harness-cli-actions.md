# Harness CLI actions

Proem provides a collection of CLI commands that can be run by agents or automation scripts, in order to keep information handoff between steps standardized. This page describes the full list of available commands and how to run them.

## Running harness actions

Proem has a single `mise` task entrypoint that's run via the command `mise run harness`. This task simply runs `.harness/harness.ts` using its installed `node` version. This script expects its first parameter to be an existing action name to be invoked by it. An action name is understood simply as the name of a `.ts` script within `.harness` folder (`utils` folder excluded), without its extension. Also, in front of the desired action name, you provide all its arguments.

*Example 1*: to create a new run manifest of name prefix `test-run`, run the command `mise run harness create-run-manifest test-run`.

*Example 2*: to have the run step `step-1` manifest updated back to the `test-run-123456` run manifest, run the command `mise run harness update-step test-run-123456 step-1`.