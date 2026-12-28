# Implementation Notes

> Fill this in as part of your submission. 1–2 pages, bullet points are fine. Delete these
> instructions before submitting.

## 1. What I changed
<!-- I fixed the failing tests and added the required features. I added a status filter to the list, improved the details page and timeline, and added the approve and reject buttons with permission checks. I also made the rejection reason required, handled loading and error states, and made sure the list updates when a request is approved or rejected. Finally, I added tests to check that everything works correctly. -->



## 2. Component & state model
<!-- The app has three main components: App, List, and Detail. The App connects the List and Detail components. The List shows all requests, and the Detail shows information about the selected request. The data comes from the mock API. The components also handle loading, success, and error states. When I approve or reject a request, the list updates automatically. -->

-

## 3. Invariants I keep
<!-- ## 3. Invariants I keep

| Invariant | How / where |
|---|---|
| Only users with permission can approve or reject. | Checked in the detail component. |
| A rejection reason is required. | Checked before submitting the request. |
| Only pending requests can be approved or rejected. | Checked in the detail component. |
| The list updates after an action. | Updated when the request is approved or rejected. | -->

## 4. Testing strategy
<!-- I tested the main features to make sure they work correctly. I tested the list filter, approve and reject actions, permissions, loading and error states, and rejection reason validation. I also tested what happens when the API fails. I focused on the main features and did not spend much time on extra UI styling. -->

-

## 5. Assumptions
<!-- I assumed that the mock API represents the real backend. I also assumed that a rejection reason is required before rejecting a request. I followed the existing project structure and used the provided data and permissions. -->

-

## 6. Where I used AI
-I used AI to find reliable learning resources because I did not have much experience in some areas, especially Angular. I also used it to understand error messages and fix issues during the project. In addition, I used AI to help me understand the API folder and the backend-related logic because I was not very familiar with this area. It helped me understand the code and complete the required tasks.

## 7. What I'd improve with more time
-With more time, I would improve the CSS files to make the interface more user-friendly and improve the overall design. I would also connect the application to a real backend instead of using a mock API.
