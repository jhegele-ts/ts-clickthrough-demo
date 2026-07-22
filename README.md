# ThoughtSpot Click Through Demo

This application demonstrates how to create a "click through" flow when embedding ThoughtSpot.

## Important note

This application was built to illustrate a specific set of functionality and should not be used as a reference for best practices when building a production application. Notably, this application skips authentication entirely in favor of using `AuthType.None` (so you need to be logged in to your ThoughtSpot cluster in another tab) which is intended for use **only** during development.

If you are building an application with ThoughtSpot, please refer to [ThoughtSpot's Developer Documentation](https://developers.thoughtspot.com/) for best practices.

## How to use this demo

1. Clone this repo
2. Run `npm install` (or equivalent if using `yarn` or `pnpm`)
3. In the root of the repo, rename `.env.sample` to `.env` and provide values for the environment variables (see Environment Variables below for an explanation of each)
4. Run `npm run dev` (or equivalent to launch the dev server)

**Note**: This application was designed to work with two specific liveboards. Since you will not have access to those two liveboards, you will need to update the click through logic to work with the liveboards that are available in your ThoughtSpot cluster.

## Environment variables

| Variable Name | Details |
|---|---|
| NEXT_PUBLIC_TS_HOST | The host URL of your ThoughtSpot cluster. This is typically in the form https://company.thoughtspot.cloud |
| NEXT_PUBLIC_LB_HOME | The GUID of the liveboard to be rendered on the home page |
| NEXT_PUBLIC_LB_DETAILED | The GUID of the liveboard to be rendered on the Detailed View page |
| NEXT_PUBLIC_CLICK_ANSWER | The GUID of the answer where clicks should be detected (this answer should be in the liveboard rendered on the home page) |

## Click through logic

Building the click through flow illustrated here makes use of two ThoughtSpot events:

[`EmbedEvent.VizPointClick`](https://developers.thoughtspot.com/docs/Enumeration_EmbedEvent#_vizpointclick): This event detects a click on a ThoughtSpot liveboard and sends a payload containing information relevant to the point that was clicked. Note that the shape of this payload can and will differ depending on the visualization type.

[`HostEvent.UpdateFilters`](https://developers.thoughtspot.com/docs/Enumeration_HostEvent#_updatefilters): This event allows your code to set filter values on an embedded ThoughtSpot liveboard. Note that you must wait for the liveboard to render in order to set filter values. This means that the liveboard will technically load twice (and queries will be sent to your data warehouse twice). If this is not desirable, you can use [`runtimeFilters`](https://developers.thoughtspot.com/docs/runtime-filters) instead. However, runtime filters will override liveboard filters so using this generally means you need to build filters outside of ThoughtSpot if you want to allow users to update the filters.

The application flow is as follows:

1. Home page loads with embedded liveboard
2. User clicks on a state in the embedded liveboard
3. `EmbedEvent.VizPointClick` event fires and the state that was clicked is passed as part of the payload
4. Application navigates to `/detailed` and passes the clicked state as a search param (so the full URL is `/detailed?state=<clicked-state>`)
5. Detailed liveboard renders and, when the `onData` event fires, we use `HostEvent.UpdateFilters` to pass the value of the state filter to ThoughtSpot
6. Liveboard re-renders with the appropriate state filter applied

## Important sections

Below you'll find links to specifically important parts of this repo. These are provided for convenience as much of the content in this repo is not ThoughtSpot-specific:

* [**Click Event**](./src/components/liveboard/liveboard.tsx#L42-L52): This function handles the click event. Note that we use `data.vizId === env.NEXT_PUBLIC_CLICK_ANSWER` to ensure that we only handle click events on a single answer. Without this, we would get failures as the application would try to navigate on every click.
* [**Apply Filters**](./src/components/liveboard/liveboard.tsx#L29-L40): This function waits for the liveboard to load and then applies filters, if present. We wait for the liveboard to load to prevent race conditions where we try to apply filters prior to the liveboard being ready.
* [**Type Definitions**](./src/types/thoughtspot.d.ts): If you are not using Typescript, you can ignore this section. If you are using Typescript, this application leverages a couple of custom type definitions related to event payloads. This section is called out primarily as a warning that these types **should not** be considered comprehensive. They exist solely for this application and should not be used for production development.