# Android test checklist (Chrome on your phone)
Open the .pages.dev address in Chrome. Tick each item and tell me what failed.
1. Page loads; bottom tabs show Home, Learn, Settings; nothing is cut off at the sides.
2. Learn: open Stage 2, then "Printing output", read the lesson, open "Hello World".
3. Tap the editor. The keyboard opens and you can type. Try the Tab button.
4. Type print("Hello World"), tap Run. Wait for "Ready" first (first load needs internet). Output shows Hello World.
5. Type print(1/0), tap Run. The red error shows ZeroDivisionError.
6. Type: while True: pass (on two lines), tap Run. After about 8 seconds it says "Stopped" and the page still works.
7. Write the Hello World solution, tap "Check answer". Tests show Pass.
8. Close Chrome fully, reopen the site. Home shows your passed exercise (progress saved on this phone).
9. Settings: switch Dark and Light. Check text is readable in both.
10. Rotate the phone sideways. Layout still usable.
11. Chrome menu (three dots): look for "Install app" or "Add to Home screen". Install, open from the home screen, check it opens full screen.
12. Turn on airplane mode and reopen the installed app. Tell me what you see (Python will not run offline the first time).
Also tell me: phone model, Android version, and anything slow or hard to tap.
