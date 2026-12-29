# Implementation Notes

## 1. What I changed

- Fixed the diff classification issue so changed line items are identified correctly.
- Added a status filter to the change request list.
- Improved the detail view to show the proposed changes, totals, and timeline in chronological order.
- Added Approve and Reject actions with permission and status checks.
- Made the rejection reason required before submitting a rejection.
- Added loading and error handling for API actions.
- Made sure the list updates automatically after a request is approved or rejected.
- Added tests to cover the main features and different scenarios.

## 2. Component & state model

- The application has three main components: App, List, and Detail.
- The App component connects the List and Detail components.
- The List component displays change requests and handles filtering, loading, and error states.
- The Detail component displays the selected request, including its proposed changes and approval timeline.
- The data is provided by the mock API service.
- When a request is approved or rejected, the updated details are sent back to the App component, which updates the list.

## 3. Invariants I keep

| Invariant | How / where |
|---|---|
| Only users with the required permission can approve or reject. | Checked in the detail component. |
| A rejection reason is required. | Validated before submitting the rejection. |
| Only pending requests can be approved or rejected. | Checked in the detail component. |
| The list should reflect the latest request status. | Updated after a successful action. |

## 4. Testing strategy

- Tested the list loading, loaded, empty, and error states.
- Tested the status filter.
- Tested the proposed changes and timeline.
- Tested approval and rejection permissions.
- Tested the approve and reject actions.
- Tested rejection reason validation.
- Tested API failure scenarios to make sure the application handles errors correctly.

## 5. Assumptions

- I assumed that the mock API represents the expected backend behavior.
- I followed the existing project structure, models, and provided fixtures.
- I assumed that a rejection reason is required before rejecting a request.
- I used the provided policies and request statuses to control which actions are available.

## 6. Where I used AI

- I used AI to find reliable learning resources because I did not have much experience in some areas, especially Angular.
- I also used it to understand error messages and fix issues during the project.
- In addition, I used AI to help me understand the API folder and the backend-related logic because I was not very familiar with this area.
- AI helped me understand the code and complete the required tasks.

## 7. What I'd improve with more time

- I would improve the CSS files to make the interface more user-friendly and improve the overall design.
- I would also connect the application to a real backend instead of using a mock API.