# Equivalency Assignment: Returns Desk

**Weight:** 75% of your final grade (replaces Assignments 2, 3 and 4, and every quiz past 1, which you 100%'d.)

**Due:** Sunday, December 21 @ 11:59pm. We will set up

To submit, commit and push to this repo.

In this assignment you finish a small app for a library's returns desk. A librarian signs in, sees the books that have come back, and checks in each returned book with its condition and an optional photo of what it looked like at the desk.

The app is small, but it uses most of what the rest of the class learned this term: loading data from a server, sharing it between screens, forms, sending a signed-in user's token, and the camera. Most of the app is already built. Your job is the few pieces in each area that matter most, and each one has a lesson in the course repo showing the same thing being built step by step.

---

## before you start

**You don't have to finish everything to pass.** Every stage is marked on its own, so hand in whatever you have, even if a stage is unfinished. Stages 1 and 3 plus the reflection are enough to pass the course on their own.

Work through the stages in order and commit after each step. If you get stuck on a step for more than about 30 minutes, skip ahead to the next stage and come back later, or message me. Getting unstuck quickly is better than grinding.

**You can do the whole assignment in the browser.** The camera works there too (it opens a file chooser). If your Android emulator still works, great, use it for Stage 4 as well, but you don't need it.

Rough time for each stage, including reading the lesson it's based on:

| Stage | What | Time |
| --- | --- | --- |
| 0 | Set up | ~1 hour |
| 1 | Load the returns | 2 to 3 hours |
| 2 | Desk summary | ~1 hour |
| 3 | Check in a book | 2 to 3 hours |
| 4 | Condition photo | 2 to 3 hours |
| 5 | Reflection | ~1 hour |

---

## repo contents

| Folder | What it is |
| --- | --- |
| `backend/` | The local API the app talks to. It's the same backend the rest of the class used, with library data in it. Its [README](backend/README.md) documents every route. |
| `starter-app/` | The app you finish |

The starter app has comments marking where your work goes, numbered to match the steps in this README (for example `// 1.2`). Comments without numbers are just there to explain the code around them.

### what's already complete

| File | What it does |
| --- | --- |
| `context/AuthContext.js` | Sign in, create an account, and sign out. The session is saved on the device, so the librarian stays signed in after the app restarts. |
| `app/login.js`, `app/register.js` | Sign In and Create Account |
| `app/_layout.js` | Only signed-in users can reach the Dashboard, Check In, Returns and Desk Summary screens |
| `app/index.js` | The Dashboard, with a two-number summary and links to the other screens |
| `app/desk-summary.js` | The Desk Summary screen. It's also your worked example for step 1.4. |
| `api/client.js` | `apiRequest()`, which every request goes through. It adds the token as an `Authorization: Bearer <token>` header, and throws the server's error message when a request fails. |
| `api/returns.js` | `fetchReturns(token)`, plus the translation between the backend's field names and the app's (see below) |
| `components/` | The cards, form fields and the Condition Photo section's layout |

### the backend's field names

The backend stores every record with the generic field names it used for the rest of the class. `api/returns.js` translates them, so everything in the app only uses the names on the right:

| Backend | App | Meaning |
| --- | --- | --- |
| `date` | `date` | the day the book came back, `YYYY-MM-DD` |
| `title` | `title` | the book's title |
| `category` | `collection` | `Fiction`, `Non-fiction`, `Children's`, `Reference` or `Periodicals` |
| `value` | `lateFee` | the late fee charged, in dollars |
| `rating` | `condition` | 1 (needs repair) to 5 (like new) |
| `notes` | `notes` | condition notes, can be empty |
| `details` | `details` | anything extra, such as `{ callNumber }`. Your condition photo goes in here. |

---

## missed a lesson? where to look

Everything you need for each stage was built in class, one small step at a time, in the course repo. For each stage, read that lesson's README, which has the steps and solutions, and skim its slides.

| Stage | Lesson | Course repo folder | Slides |
| --- | --- | --- | --- |
| 1 | 13: loading and error states | `03 - data + async/ex05 - state handling for requests` | `Day 13 - stateful requests.pdf` |
| 1 | 15: sharing state between screens | `04 - advanced state/ex01 - shared state` | `Day 15 - shared state.pdf` |
| 2 | `.reduce()` | [this short article](https://dev.to/savagepixie/understanding-reduce-in-javascript-3jkh), and `averageCondition` in `lib/metrics.js` | |
| 3 | 16: forms and saved state | `04 - advanced state/ex02 - forms` | `Day 16 - forms.pdf` |
| 3 | 17 and 18: auth and sending the token | `05 - auth/` | `17 - intro to auth.pdf`, `18 - accounts and saved sessions.pdf` |
| 4 | 19: the camera and permissions | `06 - hardware/ex01 - camera intro` (part 1 is almost exactly Stage 4) | `01 - camera intro.pdf` |
| 4 | 20: saving a photo with a record | `06 - hardware/ex02 - integration + sensors` | `02 - integrations + sensors.pdf` |

Each folder's commit history builds the example one change at a time, which is the closest thing to sitting in the lecture. From the course repo:

```bash
git log --oneline -- "04 - advanced state/ex01 - shared state"
git show <commit hash>
```

For example, `19e2e17`, `be69d15`, `5c51a69` and `4fb8fc3` add the loading, error and success states in lesson 13, and `cfcc43d` through `2635d2d` move shared data into a context in lesson 15.

---

## setup

Start the backend in one terminal:

```bash
cd backend
npm install
npm run dev
```

Two accounts are set up for you:

| Email | Password | Returns |
| --- | --- | --- |
| `librarian@example.com` | `Password123!` | 14 returned books |
| `branch2@example.com` | `Password123!` | none |

The backend saves the returns you check in, in `backend/src/data/db.json`. To put the data back the way it started, stop the server and run `npm run reset-data`. The backend terminal prints a line for every request it gets (like `GET /entries 200`), and some checks below ask you to look at it.

Start the app in a second terminal:

```bash
cd starter-app
npm install
npx expo start
```

Press `w` to open it in the browser.

<details>
<summary>Using the Android emulator or your phone instead (optional)</summary>

The app uses native modules (`expo-secure-store` and `expo-image-picker`, both already installed), so it needs a development build, not Expo Go:

```bash
npm run android:dev
```

The first build takes a few minutes. `api/apiBaseUrl.js` already handles the Android emulator. On a physical phone, put your computer's LAN IP address in `PHYSICAL_DEVICE_BASE_URL` in that file.

</details>

---

## stages

<details>
<summary><strong>Stage 0: Set Up</strong></summary>

- **0.1** Start the backend and the app (see [setup](#setup)).
- **0.2** Sign in as `librarian@example.com`.

**Check:**
- A wrong password shows `Invalid email or password`.
- After signing in, the Dashboard says "Signed in as Front Desk".
- The Dashboard shows `Returned 0`. That's correct for now: nothing loads the returns until Stage 1.
- Sign out returns to Sign In.

</details>

<details>
<summary><strong>Stage 1: Load the Returns</strong></summary>

Builds on lessons 13 (loading and error states) and 15 (sharing state with context).

The returns live in one shared place, `context/ReturnsContext.js`, and every screen reads them with `useReturns()`. In this stage you make that shared state actually load the returns from the backend, and make the Returns screen show the right thing while it does.

- **1.1** In `context/ReturnsContext.js`, change the starting value of `isLoading`. Nothing has loaded when the app opens, so the screens should show they're loading.
- **1.2** Write `loadRecords`:
  - set `isLoading` to `true` and clear `errorMessage`
  - call `fetchReturns(token)`, and store the returns it resolves with in `records`
  - if it fails, store `error.message` in `errorMessage` (paste in the `401` check from the comment first)
  - set `isLoading` back to `false` either way
- **1.3** Call `loadRecords` in a `useEffect` that runs whenever `token` changes. When `token` is `null`, don't send a request.
- **1.4** In `app/returns.js`, show only one of these at a time: `LoadingCard` while loading, `ErrorCard` when there's an error (its **Try again** calls `loadRecords`), `EmptyCard` when there are no returns, and the list otherwise. `app/desk-summary.js` does the loading and error part already, so use it as your example.

**Check:**
- The Dashboard shows `Returned 14`. (`Needs repair` stays `0` until Stage 2.)
- Returns lists all 14 books.
- The backend terminal shows one `GET /entries 200` when you sign in, and opening Returns or Desk Summary sends no more requests.
- Sign out and sign in as `branch2@example.com`: Returns shows the empty card.
- Set `TEST_PARAMS` in `api/returns.js` to `'delay=2000'`, save, and sign in again: the loading card shows for 2 seconds.
- Set it to `'error=1'`, save, and sign in again: Returns shows the error card. Set it back to `''`, save, and press **Try again** (or sign in again if the app reloaded): the returns load.

Don't forget to set `TEST_PARAMS` back to `''`!

</details>

<details>
<summary><strong>Stage 2: Desk Summary</strong></summary>

The Desk Summary screen and the Dashboard already call these functions and format their results. You only write the calculations, in `lib/metrics.js`. `averageCondition` above them is a finished example of `.reduce()`.

- **2.1** Write `totalLateFees`: the sum of every return's `lateFee`.
- **2.2** Write `countNeedingRepair`: how many returns have a `condition` of `REPAIR_THRESHOLD` or lower.

Both have to work for an empty array (they should return `0`).

**Check:** signed in as `librarian@example.com`:

| Where | Shows |
| --- | --- |
| Desk Summary: Books returned | 14 |
| Desk Summary: Late fees | $11.50 |
| Desk Summary: Average condition | 3.5 / 5 |
| Desk Summary: Needs repair | 3 |
| Desk Summary: Busiest collection | Fiction |
| Dashboard: Needs repair | 3 |

Signed in as `branch2@example.com`, everything shows `0` (or `$0.00`) and nothing crashes.

</details>

<details>
<summary><strong>Stage 3: Check In a Book</strong></summary>

Builds on lessons 16 (forms and saved state) and 17 and 18 (sending the token).

The form's fields, its saving and error states, and `handleSubmit` in `app/check-in.js` are already done. You write the validation, the request, and the shared-state update.

- **3.1** In `lib/validation.js`, add the three missing rules to `validateReturn`: title, late fee and condition. The date and collection rules are already there as examples.
- **3.2** In `api/returns.js`, write `createReturn(token, bookReturn)`. It sends the return to `POST /entries` with `apiRequest`, and resolves with the saved return (which now has an `id`). The comment above it explains the details.
- **3.3** In `context/ReturnsContext.js`, write `addReturn(bookReturn)`. It saves the return with `createReturn`, adds the saved return to `records`, and returns it. **Don't** call `loadRecords`: the point is that every screen updates without fetching the list again.

**Check:**
- Clear the late fee and press **Check in** with everything else empty: title, collection, late fee and condition each show their own message, and nothing is saved.
- Enter `-5`, then `abc`, as the late fee: the late fee shows its message each time.
- Check in `The Hobbit`, Fiction, late fee `0.50`, condition `2`: the confirmation shows it, and the form resets.
- The backend terminal shows one `POST /entries 201` and no `GET /entries`.
- Without fetching anything, the Dashboard shows `Returned 15` and `Needs repair 4`, The Hobbit is at the end of Returns, and Desk Summary shows `$12.00` in late fees.
- Sign out and sign back in: The Hobbit is still there, because it's saved on the backend.
- Set `TEST_PARAMS` to `'error=1'` and check in a book: the error message shows, and the form keeps what you typed. Set it back to `''`.

To start again from 14 returns, stop the backend, run `npm run reset-data`, and start it again.

</details>

<details>
<summary><strong>Stage 4: Condition Photo</strong></summary>

Builds on lessons 19 (the camera and permissions) and 20 (saving a photo with a record).

`components/ConditionPhoto.js` already has its layout: a title, an explanation, the photo or an empty box, **Take photo** and **Remove** buttons, and a place for messages. It's a **controlled component**, like a `TextInput` with `value` and `onChangeText`: the Check In screen keeps the photo in its own state and passes it in as `photo`, and the component calls `onChange` with a new photo, or with `null` to remove it.

- **4.1** In `app/check-in.js`, import `ConditionPhoto`, keep the photo in state (starting as `null`), and render `<ConditionPhoto />` below the notes field, passing it the photo and `onChange`.

  To check the layout before the camera works, start the state with a hard-coded photo:

  ```js
  { uri: 'https://picsum.photos/seed/book/800/600', takenAt: new Date().toISOString() }
  ```

  The photo and "Condition photo taken at ..." should show, and **Remove** should clear it. Put `null` back when it looks right.
- **4.2** In `components/ConditionPhoto.js`, write the rest of `takePhoto`: ask for camera permission when the user presses the button, show a message if they say no, open the camera, and call `onChange` with `{ uri, takenAt }`. The comment in the code walks through it, and lesson 19 part 1 builds almost exactly this.
- **4.3** In `app/check-in.js`, send the photo with the return as `details: { conditionPhoto: photo }` (or `details: {}` when there's no photo), and clear the photo after a successful save.
- **4.4** In `components/ReturnCard.js`, when a return has `details.conditionPhoto`, show a small version of the photo and when it was taken.

**Check:**
- In the browser, **Take photo** opens a file chooser. Pick any image: it appears, with "Condition photo taken at ..." underneath, and the button says **Retake photo**.
- Closing the file chooser (or the camera) without picking anything keeps the photo that was already there.
- **Remove** clears it.
- Check in a book with a photo: it appears at the end of Returns, with the photo on its card.
- Check in a book without a photo: it saves, and its card looks like the other cards.
- If you're using the emulator or a phone: say **Don't allow** when it asks for the camera. Your message shows, and the book can still be checked in without a photo.

The photo's `uri` is a file on the device that took it. In the browser it only lasts until the page reloads, so after a reload, older photos won't show on their cards. A real app would upload the photo to a server. For this assignment, saving the `uri` is enough.

</details>

<details>
<summary><strong>Stage 5: Reflection</strong></summary>

Answer the questions in [reflection](#reflection) at the bottom of this README.

</details>

---

## before you submit

- The app runs without errors.
- `TEST_PARAMS` in `api/returns.js` is back to `''`.
- Your commits show your progress through the stages.
- **You answered the reflection questions!**

---

## evaluation

> Submissions must build and run in order to be graded.

Evaluation is based mainly on how the app behaves when it runs. Commit as you go so your history shows your progress, document any outside resources you use, and be prepared to explain your code.

| Category | Marks | What's assessed |
| --- | ---: | --- |
| Loading the returns | 4 | The shared state loads the signed-in librarian's returns with their token, and the Returns screen shows loading, error (with retry) and empty states |
| Desk summary | 2 | Both calculations are correct, including for no returns |
| Checking in a book | 5 | Validation messages per field; `POST /entries` with the token; the new return appears on every screen without a re-fetch |
| Condition photo | 5 | The camera, permission and errors are handled in the section; the photo is saved in `details` and shown on the card |
| Reflection | 4 | Clear answers that refer to your own code |

**Total: 20 marks**, worth 75% of your final grade.

### rubric

**Loading the Returns (4 marks)**

| Level | Description |
| --- | --- |
| Excellent (4) | The returns load once when the librarian signs in, and again when a different librarian signs in. No request is sent without a token. Returns shows the loading, error (with a working Try again) and empty states at the right times, one at a time. |
| Good (3) | Works, with one minor issue, such as a missing empty state, or a request sent before sign-in. |
| Satisfactory (2) | The returns load into shared state, but a loading or error state is missing, or they don't reload for a different librarian. |
| Needs Work (1) | `loadRecords` is written, but the returns don't load reliably. |
| Poor / Incomplete (0) | The returns aren't loaded from the backend. |

**Desk Summary (2 marks)**

| Level | Description |
| --- | --- |
| Excellent (2) | Both functions return the expected values, and `0` for an empty array. |
| Satisfactory (1) | One function is correct, or both are correct but one breaks on an empty array. |
| Poor / Incomplete (0) | Neither is correct. |

**Checking In a Book (5 marks)**

| Level | Description |
| --- | --- |
| Excellent (5) | All three new rules are checked, each with its own message. A valid return is sent to `POST /entries` with the token, added to the shared returns without a re-fetch, and appears on the Dashboard, Returns and Desk Summary. A failed save shows its message and keeps the form. |
| Good (4) | Works, with one rule missing or one minor issue. |
| Satisfactory (3) | Returns are saved to the backend, but the other screens only update after a re-fetch, or the validation is incomplete. |
| Needs Work (1-2) | `createReturn` is written, but saving doesn't work reliably, or new returns never appear on other screens. |
| Poor / Incomplete (0) | Returns aren't sent to the backend. |

**Condition Photo (5 marks)**

| Level | Description |
| --- | --- |
| Excellent (5) | Take, retake and remove all work, and cancelling keeps the existing photo. Permission is requested when the user presses the button, and a denial or camera error shows a message without stopping the check-in. The photo is saved in the return's `details` and shown on its card, and returns without a photo still save and look normal. |
| Good (4) | Works, with one minor issue, such as the photo not being cleared after saving. |
| Satisfactory (3) | The photo is taken and shown on the form, but isn't saved with the return or shown on the card, or a denied permission isn't handled. |
| Needs Work (1-2) | The section is on the form, but the camera doesn't work. |
| Poor / Incomplete (0) | No condition photo section. |

**Reflection (4 marks)**

| Level | Description |
| --- | --- |
| Excellent (4) | Answers every question clearly, and refers to specific files, functions or commits. |
| Good (3) | Answers every question, with some specific references. |
| Satisfactory (2) | Answers every question, but stays general. |
| Needs Work (1) | Missing an answer, or shows limited understanding. |
| Poor / Incomplete (0) | Missing. |

---

## AI tools

The `AGENTS.md` file in this repo is the same one from the other assignments. If you use an AI assistant, it should explain and guide rather than write the code for you. **Don't edit `AGENTS.md`.**

---

## reflection

Answer each question in 2 to 4 sentences, referring to your own code. Honest answers about problems, mistakes or confusion won't lower your mark. If you didn't get to a stage, say what you would have tried.

1. Walk through what happens from the moment the librarian signs in until the returns appear on the Returns screen. Name the provider, the function and the state involved, and say where the token comes from and how it gets into the request.
> When the librarian signs in, the `AuthContext` context creates a session using the email and password (as long as the `login` function from `starter-app\src\api\auth.js` accepts them). The aforementioned context sets the session to its state `session`, and using the `saveSession` function from `starter-app\src\lib\sessionStorage`, taking the `token` and `user` values that were returned from the `login` function. `sessionStorage` stores the session information on the local device, so that it can be used between reloads. <br/>
> Once the `AuthContext` has worked through logging in the librarian and everythign that necessitates, the rest of the app is able to pull all of the relevant information from the context itself. This is how the library dashboard protects itself from unauthenticated users. Now that the librarian has logged in, they are able to navigate to the returns without issue.
2. When you check in a book, how does it end up on the Dashboard, Returns and Desk Summary without the list being fetched again? Point to the line that makes it happen.
> Though the checked in return is sent to the backend databank, instead of refetching the new list, this app adds the newest return record to the existing cached return entries. The version of the return added to the entries is taken from the response the backend sends, formatted to match what the records expect of the return records. This part of this process is handled by the ReturnsContext context, and the relevant line is 72 from `starter-app\src\context\ReturnsContext.js`.
3. What happens in your Condition Photo section when the user denies camera permission, and when the user closes the camera without taking a photo? Say where you tested it (browser, emulator or phone), and what you couldn't test.
> I wasn't able to test this on my browser. Firefox accepts all permissions automatically because it is from `localhost`. Based on what I programmed, however, there will be an error message saying that a condition photo requires camera permissions. The error message, does, however, clarify that the photo is not required to complete a return (and does not cause the form to not submit).
4. Think of the condition photo as an archival record. What does it record well, what could make it misleading (for example, lighting, or what's in the frame), and what does your app keep or not keep about the photo and the person returning the book?
> I think that a well taken photo could be really helpful not just for record keeping, but also for allowing the library to figure out how many copies of what kinds of books they should realistically be stocking, and when to preemptively repair their books instead of letting them fall into disrepair. A photo for intake could very easily be misleading, however, if the angle doesn't show any existing damage, or yes, if the lighting is poor. This app keeps the information about the user who submitted the check-in record, and the date and time that the photo was submitted at. Unfortunately, though the photo's field is named "takenAt", it would be more accurate to call it "submittedAt", as it is created only upon submission of the check-in record.

***ENTER YOUR RESPONSE TO THE REFLECTION PROMPT HERE***
I entered them above, under the ordered list itself. Thank you again for doing this Oliver, I hope your well-deserved break is as restful as you need it to be, and that you have a wonderful winter holiday season!
