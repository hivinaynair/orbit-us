# OrbitUs screens, page by page

Every light-theme board from the design canvas, grouped the way the canvas groups them. For each board: the HTML source in `boards/` (the markup, copy and token use to build from) and a PNG in `screens/<page>/` (what it should look like). Mobile PNGs are rendered at 2x, web at 1x.

Rows on each page are flows; boards in a row run left to right through that flow's states. The italic notes are the designer's notes from the canvas and carry the behaviour rules for that row.

Not included on purpose: dark/night boards (light theme only for now), the old v1 landing, and the landing hero experiments (Hero B "Product first" on white was picked and is already inside `Landing_v2`; `Hero_B_Product` is kept only because the motion boards import it).

## Contents

- [M1 · Sign in and onboarding](#m1--sign-in-and-onboarding) (48 boards)
- [M2 · Today and the daily orbit](#m2--today-and-the-daily-orbit) (31 boards)
- [M3 · Match](#m3--match) (25 boards)
- [M4 · Guru and Practise](#m4--guru-and-practise) (23 boards)
- [M5 · Journal](#m5--journal) (13 boards)
- [M6 · Explore](#m6--explore) (19 boards)
- [M7 · You, privacy and safety](#m7--you-privacy-and-safety) (20 boards)
- [M8 · System states](#m8--system-states) (12 boards)
- [W1 · Web: Sign in and onboarding](#w1--web-sign-in-and-onboarding) (47 boards)
- [W2 · Web: Today](#w2--web-today) (31 boards)
- [W3 · Web: Match](#w3--web-match) (25 boards)
- [W4 · Web: Guru and Practise](#w4--web-guru-and-practise) (23 boards)
- [W5 · Web: Journal](#w5--web-journal) (13 boards)
- [W6 · Web: Explore](#w6--web-explore) (19 boards)
- [W7 · Web: You](#w7--web-you) (18 boards)
- [W8 · Web: System states, updates and search](#w8--web-system-states-updates-and-search) (16 boards)
- [Web landing v2](#web-landing-v2) (1 boards)
- [Web landing v2 · Motion](#web-landing-v2--motion) (6 boards)


## M1 · Sign in and onboarding

_Mobile-first. Phone OTP sign-in, a standalone DPDP consent notice, birth details with every error, the first chart reveal, and partner invite and join. Each row is one flow; screens left to right are its states._


_Sign in. Phone OTP is the default in India; Google as the second option. Every error keeps what the person typed._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| M1_Splash | Splash | 390×844 | [html](boards/M1_Splash.dc.html) | [png](screens/m1/M1_Splash.png) |
| M1_Welcome | Welcome | 390×844 | [html](boards/M1_Welcome.dc.html) | [png](screens/m1/M1_Welcome.png) |
| M1_Phone | Phone, empty | 390×844 | [html](boards/M1_Phone.dc.html) | [png](screens/m1/M1_Phone.png) |
| M1_PhoneError | Phone, invalid | 390×844 | [html](boards/M1_PhoneError.dc.html) | [png](screens/m1/M1_PhoneError.png) |
| M1_PhoneSending | Phone, sending | 390×844 | [html](boards/M1_PhoneSending.dc.html) | [png](screens/m1/M1_PhoneSending.png) |
| M1_OTP | Code, waiting | 390×844 | [html](boards/M1_OTP.dc.html) | [png](screens/m1/M1_OTP.png) |
| M1_OTPChecking | Code, checking | 390×844 | [html](boards/M1_OTPChecking.dc.html) | [png](screens/m1/M1_OTPChecking.png) |
| M1_OTPWrong | Code, wrong | 390×844 | [html](boards/M1_OTPWrong.dc.html) | [png](screens/m1/M1_OTPWrong.png) |
| M1_OTPLocked | Code, locked | 390×844 | [html](boards/M1_OTPLocked.dc.html) | [png](screens/m1/M1_OTPLocked.png) |

_Consent and birth details. The DPDP notice stands alone, lists each data item with its purpose, and each optional purpose has its own switch. Withdrawing is one tap in You > Privacy._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| M1_Consent | Consent notice | 390×844 | [html](boards/M1_Consent.dc.html) | [png](screens/m1/M1_Consent.png) |
| M1_Language | Language | 390×844 | [html](boards/M1_Language.dc.html) | [png](screens/m1/M1_Language.png) |
| M1_Birth | Birth, empty | 390×844 | [html](boards/M1_Birth.dc.html) | [png](screens/m1/M1_Birth.png) |
| M1_BirthErrors | Birth, errors | 390×844 | [html](boards/M1_BirthErrors.dc.html) | [png](screens/m1/M1_BirthErrors.png) |
| M1_BirthFilled | Birth, filled | 390×844 | [html](boards/M1_BirthFilled.dc.html) | [png](screens/m1/M1_BirthFilled.png) |
| M1_PlaceSearch | Place search | 390×844 | [html](boards/M1_PlaceSearch.dc.html) | [png](screens/m1/M1_PlaceSearch.png) |
| M1_PlaceNone | Place, no results | 390×844 | [html](boards/M1_PlaceNone.dc.html) | [png](screens/m1/M1_PlaceNone.png) |
| M1_PlaceOffline | Place, can't search | 390×844 | [html](boards/M1_PlaceOffline.dc.html) | [png](screens/m1/M1_PlaceOffline.png) |
| M1_BirthTimeUnknown | Unknown birth time | 390×844 | [html](boards/M1_BirthTimeUnknown.dc.html) | [png](screens/m1/M1_BirthTimeUnknown.png) |
| M1_Under18 | Under 18 | 390×844 | [html](boards/M1_Under18.dc.html) | [png](screens/m1/M1_Under18.png) |

_Lenses and the first chart. Picking a lens is the first choice that feels like play. Computing has a real wait, so it shows what is happening, then a reveal._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| M1_Lens | Pick lenses | 390×844 | [html](boards/M1_Lens.dc.html) | [png](screens/m1/M1_Lens.png) |
| M1_Computing | Computing chart | 390×844 | [html](boards/M1_Computing.dc.html) | [png](screens/m1/M1_Computing.png) |
| M1_ChartReady | Chart ready | 390×844 | [html](boards/M1_ChartReady.dc.html) | [png](screens/m1/M1_ChartReady.png) |
| M1_ChartError | Chart failed | 390×844 | [html](boards/M1_ChartError.dc.html) | [png](screens/m1/M1_ChartError.png) |
| M1_ChartAmbiguous | Clock change | 390×844 | [html](boards/M1_ChartAmbiguous.dc.html) | [png](screens/m1/M1_ChartAmbiguous.png) |

_Three kinds of users. Quick check needs no account. Solo daily: “Add my person” or “Just me for now”, both complete. Both partners: invite is optional, offered after the match and from Today. The invite and join screens here are reached that way._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| M1_Invite | Invite partner | 390×844 | [html](boards/M1_Invite.dc.html) | [png](screens/m1/M1_Invite.png) |
| M1_Waiting | Waiting for partner | 390×844 | [html](boards/M1_Waiting.dc.html) | [png](screens/m1/M1_Waiting.png) |
| M1_JoinCode | Join, enter code | 390×844 | [html](boards/M1_JoinCode.dc.html) | [png](screens/m1/M1_JoinCode.png) |
| M1_JoinChecking | Join, checking | 390×844 | [html](boards/M1_JoinChecking.dc.html) | [png](screens/m1/M1_JoinChecking.png) |
| M1_JoinInvalid | Join, bad code | 390×844 | [html](boards/M1_JoinInvalid.dc.html) | [png](screens/m1/M1_JoinInvalid.png) |
| M1_JoinExpired | Join, expired | 390×844 | [html](boards/M1_JoinExpired.dc.html) | [png](screens/m1/M1_JoinExpired.png) |
| M1_JoinTaken | Join, already linked | 390×844 | [html](boards/M1_JoinTaken.dc.html) | [png](screens/m1/M1_JoinTaken.png) |
| M1_PartnerConsent | Partner sees invite | 390×844 | [html](boards/M1_PartnerConsent.dc.html) | [png](screens/m1/M1_PartnerConsent.png) |
| M1_Linked | Linked | 390×844 | [html](boards/M1_Linked.dc.html) | [png](screens/m1/M1_Linked.png) |
| M1_SoloConfirm | Skip partner | 390×844 | [html](boards/M1_SoloConfirm.dc.html) | [png](screens/m1/M1_SoloConfirm.png) |
| M1_Notify | Notification ask | 390×844 | [html](boards/M1_Notify.dc.html) | [png](screens/m1/M1_Notify.png) |

_Partner, added by you. For a partner who isn't on OrbitUs yet. Only nickname, birth date, time (or unknown) and city. One at a time. They power match, the daily suite and Guru's match facts, never journal, quiz or traits. You confirm you have their okay (DPDP), the data is used only for your match, and they can later claim it, correct it, or have it removed._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| M1_PartnerChoice | Who’s in your orbit | 390×844 | [html](boards/M1_PartnerChoice.dc.html) | [png](screens/m1/M1_PartnerChoice.png) |
| M1_PartnerForm | Their details | 390×844 | [html](boards/M1_PartnerForm.dc.html) | [png](screens/m1/M1_PartnerForm.png) |
| M1_PartnerFormErrors | Their details, errors | 390×844 | [html](boards/M1_PartnerFormErrors.dc.html) | [png](screens/m1/M1_PartnerFormErrors.png) |
| M1_PartnerPermissionEmpty | Permission, not ticked | 390×844 | [html](boards/M1_PartnerPermissionEmpty.dc.html) | [png](screens/m1/M1_PartnerPermissionEmpty.png) |
| M1_PartnerPermission | Permission, ticked | 390×844 | [html](boards/M1_PartnerPermission.dc.html) | [png](screens/m1/M1_PartnerPermission.png) |
| M1_PartnerAdded | Match ready, added by you | 390×844 | [html](boards/M1_PartnerAdded.dc.html) | [png](screens/m1/M1_PartnerAdded.png) |
| M1_PartnerClaim | Partner claims profile | 390×844 | [html](boards/M1_PartnerClaim.dc.html) | [png](screens/m1/M1_PartnerClaim.png) |
| M1_PartnerCorrected | Partner fixed details | 390×844 | [html](boards/M1_PartnerCorrected.dc.html) | [png](screens/m1/M1_PartnerCorrected.png) |
| M1_PartnerManage | Manage added partner | 390×844 | [html](boards/M1_PartnerManage.dc.html) | [png](screens/m1/M1_PartnerManage.png) |
| M1_PartnerRemove | Remove added partner | 390×844 | [html](boards/M1_PartnerRemove.dc.html) | [png](screens/m1/M1_PartnerRemove.png) |

_Quick match, no account. Check once without signing up; you’re filled in, their card is open. Save opens a sheet: phone or Google plus the other person’s okay (DPDP)._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| M1_QuickCheck | Quick match, form | 390×844 | [html](boards/M1_QuickCheck.dc.html) | [png](screens/m1/M1_QuickCheck.png) |
| M1_QuickResult | Quick match, result | 390×844 | [html](boards/M1_QuickResult.dc.html) | [png](screens/m1/M1_QuickResult.png) |
| M1_QuickSave | Quick match, save | 390×844 | [html](boards/M1_QuickSave.dc.html) | [png](screens/m1/M1_QuickSave.png) |

## M2 · Today and the daily orbit

_Today is a ~3-minute loop: read the sky, one habit, check in, one card. Couple streak counts when both finish. Includes celebration, done, waiting on partner, solo, rest day, night, Hindi, loading, offline and partial failure._


_The daily loop, about 3 minutes. Four steps in a fixed order; the next one glows saffron. Each step opens as a sheet so Today never leaves the screen. Content changes daily from both charts; each card names its source._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| M2_Today | Today, fresh morning | 390×1180 | [html](boards/M2_Today.dc.html) | [png](screens/m2/M2_Today.png) |
| M2_Reading | Step 1, reading | 390×844 | [html](boards/M2_Reading.dc.html) | [png](screens/m2/M2_Reading.png) |
| M2_Habit | Step 2, habit | 390×844 | [html](boards/M2_Habit.dc.html) | [png](screens/m2/M2_Habit.png) |
| M2_CheckIn | Step 3, check-in | 390×844 | [html](boards/M2_CheckIn.dc.html) | [png](screens/m2/M2_CheckIn.png) |
| M2_Tarot | Step 4, card face down | 390×844 | [html](boards/M2_Tarot.dc.html) | [png](screens/m2/M2_Tarot.png) |
| M2_TarotOpen | Step 4, card turned | 390×844 | [html](boards/M2_TarotOpen.dc.html) | [png](screens/m2/M2_TarotOpen.png) |
| M2_TodayProgress | Today, 2 of 4 | 390×844 | [html](boards/M2_TodayProgress.dc.html) | [png](screens/m2/M2_TodayProgress.png) |
| M2_StepDone | Step done, micro moment | 390×844 | [html](boards/M2_StepDone.dc.html) | [png](screens/m2/M2_StepDone.png) |

_Finishing. The streak counts only when both finish, so partners help each other rather than compete. No points, gems or leaderboards. The done state closes the loop and opens tomorrow._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| M2_Celebrate | Both finished | 390×844 | [html](boards/M2_Celebrate.dc.html) | [png](screens/m2/M2_Celebrate.png) |
| M2_Done | Done for today | 390×844 | [html](boards/M2_Done.dc.html) | [png](screens/m2/M2_Done.png) |
| M2_WaitPartner | You finished, partner hasn't | 390×844 | [html](boards/M2_WaitPartner.dc.html) | [png](screens/m2/M2_WaitPartner.png) |
| M2_Nudged | Nudge sent | 390×844 | [html](boards/M2_Nudged.dc.html) | [png](screens/m2/M2_Nudged.png) |
| M2_Saptapadi | Milestone, 21 days | 390×844 | [html](boards/M2_Saptapadi.dc.html) | [png](screens/m2/M2_Saptapadi.png) |
| M2_SundayRecap | Sunday recap | 390×844 | [html](boards/M2_SundayRecap.dc.html) | [png](screens/m2/M2_SundayRecap.png) |

_Variants. Solo users get the full loop, with the partner row replaced by an invite. Rest days protect the streak (2 a month). A missed day is never shamed. Streaks can be hidden._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| M2_TodaySolo | Solo, no partner | 390×844 | [html](boards/M2_TodaySolo.dc.html) | [png](screens/m2/M2_TodaySolo.png) |
| M2_RestDay | Rest day | 390×844 | [html](boards/M2_RestDay.dc.html) | [png](screens/m2/M2_RestDay.png) |
| M2_Missed | Back after a gap | 390×844 | [html](boards/M2_Missed.dc.html) | [png](screens/m2/M2_Missed.png) |
| M2_TodayHindi | Hindi | 390×844 | [html](boards/M2_TodayHindi.dc.html) | [png](screens/m2/M2_TodayHindi.png) |
| M2_NoStreak | Streaks hidden | 390×844 | [html](boards/M2_NoStreak.dc.html) | [png](screens/m2/M2_NoStreak.png) |
| M2_TodayAdded | Partner added by you | 390×844 | [html](boards/M2_TodayAdded.dc.html) | [png](screens/m2/M2_TodayAdded.png) |

_Loading and errors. Skeletons match the real layout. Offline shows today's saved reading. A failed card fails alone, with a retry, and the rest of the page keeps working._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| M2_Loading | Loading | 390×844 | [html](boards/M2_Loading.dc.html) | [png](screens/m2/M2_Loading.png) |
| M2_Offline | Offline | 390×844 | [html](boards/M2_Offline.dc.html) | [png](screens/m2/M2_Offline.png) |
| M2_ReadingError | Reading failed | 390×844 | [html](boards/M2_ReadingError.dc.html) | [png](screens/m2/M2_ReadingError.png) |
| M2_Approx | Approximate birth time | 390×844 | [html](boards/M2_Approx.dc.html) | [png](screens/m2/M2_Approx.png) |
| M2_Late | Late, orbit almost over | 390×844 | [html](boards/M2_Late.dc.html) | [png](screens/m2/M2_Late.png) |

_Listen and share. Every reading can be read aloud in the reading's language (English, Hindi or Hinglish), with pause and speed. Today's line is one short sentence to copy or send on WhatsApp; sharing opens WhatsApp, and we never see the chat._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| M2_ReadingListen | Reading, playing aloud | 390×844 | [html](boards/M2_ReadingListen.dc.html) | [png](screens/m2/M2_ReadingListen.png) |
| M2_ReadingPaused | Reading, paused | 390×844 | [html](boards/M2_ReadingPaused.dc.html) | [png](screens/m2/M2_ReadingPaused.png) |
| M2_ReadingAudioLoad | Reading, preparing voice | 390×844 | [html](boards/M2_ReadingAudioLoad.dc.html) | [png](screens/m2/M2_ReadingAudioLoad.png) |
| M2_ReadingAudioError | Reading, audio failed | 390×844 | [html](boards/M2_ReadingAudioError.dc.html) | [png](screens/m2/M2_ReadingAudioError.png) |
| M2_LineCopied | Today's line copied | 390×844 | [html](boards/M2_LineCopied.dc.html) | [png](screens/m2/M2_LineCopied.png) |
| M2_LineShare | Share line on WhatsApp | 390×844 | [html](boards/M2_LineShare.dc.html) | [png](screens/m2/M2_LineShare.png) |

## M3 · Match

_Match across three lenses, with tradition settings, the relationship-health quiz, and every empty, loading, error and low-score state._


_Three lenses, one couple. Vedic shows every koota with its points; tap any row for tradition and research side by side. Where traditions disagree (Manglik, Gana tables), the app says so and lets people pick their tradition._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| M3_Match | Vedic | 390×844 | [html](boards/M3_Match.dc.html) | [png](screens/m3/M3_Match.png) |
| M3_Koota | Koota detail | 390×844 | [html](boards/M3_Koota.dc.html) | [png](screens/m3/M3_Koota.png) |
| M3_Manglik | Manglik, traditions differ | 390×844 | [html](boards/M3_Manglik.dc.html) | [png](screens/m3/M3_Manglik.png) |
| M3_Tradition | Tradition settings | 390×844 | [html](boards/M3_Tradition.dc.html) | [png](screens/m3/M3_Tradition.png) |
| M3_Western | Western | 390×844 | [html](boards/M3_Western.dc.html) | [png](screens/m3/M3_Western.png) |
| M3_Health | Relationship health | 390×844 | [html](boards/M3_Health.dc.html) | [png](screens/m3/M3_Health.png) |

_The relationship-health quiz. 10 short questions each, answered privately; results appear only when both finish. Nobody sees the other's answers, only the shared picture._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| M3_QuizIntro | Quiz intro | 390×844 | [html](boards/M3_QuizIntro.dc.html) | [png](screens/m3/M3_QuizIntro.png) |
| M3_QuizQ | Quiz question | 390×844 | [html](boards/M3_QuizQ.dc.html) | [png](screens/m3/M3_QuizQ.png) |
| M3_QuizWait | Quiz, waiting on partner | 390×844 | [html](boards/M3_QuizWait.dc.html) | [png](screens/m3/M3_QuizWait.png) |
| M3_QuizSaved | Quiz, paused | 390×844 | [html](boards/M3_QuizSaved.dc.html) | [png](screens/m3/M3_QuizSaved.png) |

_States. No partner yet, partner without a birth time, rescoring, failure, and a lower score shown with care: never 'incompatible', always what to work on._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| M3_NoPartner | No partner yet | 390×844 | [html](boards/M3_NoPartner.dc.html) | [png](screens/m3/M3_NoPartner.png) |
| M3_PartnerPending | Partner joined, details pending | 390×844 | [html](boards/M3_PartnerPending.dc.html) | [png](screens/m3/M3_PartnerPending.png) |
| M3_Rescoring | Rescoring | 390×844 | [html](boards/M3_Rescoring.dc.html) | [png](screens/m3/M3_Rescoring.png) |
| M3_Error | Match failed | 390×844 | [html](boards/M3_Error.dc.html) | [png](screens/m3/M3_Error.png) |
| M3_Low | Lower score, with care | 390×844 | [html](boards/M3_Low.dc.html) | [png](screens/m3/M3_Low.png) |
| M3_Share | Share match | 390×844 | [html](boards/M3_Share.dc.html) | [png](screens/m3/M3_Share.png) |
| M3_HealthAdded | Health, partner added by you | 390×844 | [html](boards/M3_HealthAdded.dc.html) | [png](screens/m3/M3_HealthAdded.png) |

_Try a situation. Built from both partners' quiz answers (how each of you handles stress, conflict and closeness), never from sun signs. Shows each reaction, where you collide, and 3 steps to fix it, with a link to Practise. Needs both quizzes done._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| M3_Sim | Situations, pick one | 390×844 | [html](boards/M3_Sim.dc.html) | [png](screens/m3/M3_Sim.png) |
| M3_SimLoading | Situations, working | 390×844 | [html](boards/M3_SimLoading.dc.html) | [png](screens/m3/M3_SimLoading.png) |
| M3_SimResult | Situations, a fight | 390×844 | [html](boards/M3_SimResult.dc.html) | [png](screens/m3/M3_SimResult.png) |
| M3_SimNeedsQuiz | Situations, quiz not done | 390×844 | [html](boards/M3_SimNeedsQuiz.dc.html) | [png](screens/m3/M3_SimNeedsQuiz.png) |
| M3_SimError | Situations, failed | 390×844 | [html](boards/M3_SimError.dc.html) | [png](screens/m3/M3_SimError.png) |

_Porutham, the South Indian view. 10 checks, each agrees or not, instead of 36 points. Rajju and Vedha are the ones many families treat as deal-breakers, so they are called out, with exceptions shown. Same tradition-and-research split as the kootas._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| M3_Porutham | Porutham, 10 checks | 390×844 | [html](boards/M3_Porutham.dc.html) | [png](screens/m3/M3_Porutham.png) |
| M3_Rajju | Rajju detail | 390×844 | [html](boards/M3_Rajju.dc.html) | [png](screens/m3/M3_Rajju.png) |
| M3_PoruthamApprox | Porutham, birth time unknown | 390×844 | [html](boards/M3_PoruthamApprox.dc.html) | [png](screens/m3/M3_PoruthamApprox.png) |

## M4 · Guru and Practise

_Guru chat in every state (first open, typing, streaming, failed, voice, Hinglish, limits) plus safety responses and Practise._


_Guru. Answers are grounded in both charts, the journal and the research pack, and every answer shows its sources. Voice works in English, Hindi and Hinglish._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| M4_Guru | Guru, first open | 390×844 | [html](boards/M4_Guru.dc.html) | [png](screens/m4/M4_Guru.png) |
| M4_Chat | Chat | 390×844 | [html](boards/M4_Chat.dc.html) | [png](screens/m4/M4_Chat.png) |
| M4_Typing | Guru thinking | 390×844 | [html](boards/M4_Typing.dc.html) | [png](screens/m4/M4_Typing.png) |
| M4_Streaming | Answer streaming | 390×844 | [html](boards/M4_Streaming.dc.html) | [png](screens/m4/M4_Streaming.png) |
| M4_SendFailed | Message didn't send | 390×844 | [html](boards/M4_SendFailed.dc.html) | [png](screens/m4/M4_SendFailed.png) |
| M4_Voice | Voice, listening | 390×844 | [html](boards/M4_Voice.dc.html) | [png](screens/m4/M4_Voice.png) |
| M4_Hinglish | Hinglish | 390×844 | [html](boards/M4_Hinglish.dc.html) | [png](screens/m4/M4_Hinglish.png) |
| M4_History | Past chats | 390×844 | [html](boards/M4_History.dc.html) | [png](screens/m4/M4_History.png) |
| M4_HistoryEmpty | No past chats | 390×844 | [html](boards/M4_HistoryEmpty.dc.html) | [png](screens/m4/M4_HistoryEmpty.png) |

_Safety and limits. If someone mentions self-harm or abuse, Guru stops coaching and shows Indian helplines; no astrology advice in that moment. Medical, legal and money decisions get a pointer, not an answer. Daily limit is soft and friendly._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| M4_Distress | Distress detected | 390×844 | [html](boards/M4_Distress.dc.html) | [png](screens/m4/M4_Distress.png) |
| M4_Abuse | Abuse mentioned | 390×844 | [html](boards/M4_Abuse.dc.html) | [png](screens/m4/M4_Abuse.png) |
| M4_OffTopic | Outside Guru's lane | 390×844 | [html](boards/M4_OffTopic.dc.html) | [png](screens/m4/M4_OffTopic.png) |
| M4_Feedback | Rate an answer | 390×844 | [html](boards/M4_Feedback.dc.html) | [png](screens/m4/M4_Feedback.png) |
| M4_Limit | Daily limit | 390×844 | [html](boards/M4_Limit.dc.html) | [png](screens/m4/M4_Limit.png) |
| M4_GuruError | Guru unavailable | 390×844 | [html](boards/M4_GuruError.dc.html) | [png](screens/m4/M4_GuruError.png) |

_Practise. Rehearse a hard talk with an AI version of your partner, built from his chart and your journal, then get kind, specific feedback. Clearly marked as practice, never as the real Arjun._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| M4_PracticeSetup | Practise, pick a talk | 390×844 | [html](boards/M4_PracticeSetup.dc.html) | [png](screens/m4/M4_PracticeSetup.png) |
| M4_Practice | Practise, talking | 390×844 | [html](boards/M4_Practice.dc.html) | [png](screens/m4/M4_Practice.png) |
| M4_PracticeScoring | Practise, writing feedback | 390×844 | [html](boards/M4_PracticeScoring.dc.html) | [png](screens/m4/M4_PracticeScoring.png) |
| M4_PracticeFeedback | Practise, feedback | 390×844 | [html](boards/M4_PracticeFeedback.dc.html) | [png](screens/m4/M4_PracticeFeedback.png) |

_Read aloud. Every finished Guru answer has a Listen button. It speaks in the language of the answer, so Hinglish sounds like Hinglish. One answer plays at a time; starting another pauses the first. If the voice fails, the text is all there._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| M4_Listen | Answer playing aloud | 390×844 | [html](boards/M4_Listen.dc.html) | [png](screens/m4/M4_Listen.png) |
| M4_ListenLoading | Preparing the voice | 390×844 | [html](boards/M4_ListenLoading.dc.html) | [png](screens/m4/M4_ListenLoading.png) |
| M4_ListenError | Voice failed | 390×844 | [html](boards/M4_ListenError.dc.html) | [png](screens/m4/M4_ListenError.png) |
| M4_ListenHinglish | Hinglish answer playing | 390×844 | [html](boards/M4_ListenHinglish.dc.html) | [png](screens/m4/M4_ListenHinglish.png) |

## M5 · Journal

_Journal: empty, new entry, saved, offline queue, read and delete, patterns locked, unlocked and inconclusive, search._


_Journal. One tap from Today's check-in, or a longer entry here. Private by default; your partner only sees that you checked in. Patterns unlock after 7 check-ins, so insight is earned by real use._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| M5_Empty | Empty | 390×844 | [html](boards/M5_Empty.dc.html) | [png](screens/m5/M5_Empty.png) |
| M5_Journal | Entries, patterns locked | 390×844 | [html](boards/M5_Journal.dc.html) | [png](screens/m5/M5_Journal.png) |
| M5_New | New entry | 390×844 | [html](boards/M5_New.dc.html) | [png](screens/m5/M5_New.png) |
| M5_Saved | Saved | 390×844 | [html](boards/M5_Saved.dc.html) | [png](screens/m5/M5_Saved.png) |
| M5_Queued | Saved offline | 390×844 | [html](boards/M5_Queued.dc.html) | [png](screens/m5/M5_Queued.png) |
| M5_Entry | Read an entry | 390×844 | [html](boards/M5_Entry.dc.html) | [png](screens/m5/M5_Entry.png) |
| M5_Delete | Delete entry | 390×844 | [html](boards/M5_Delete.dc.html) | [png](screens/m5/M5_Delete.png) |

_Patterns. Only shown with enough data, always with the evidence count, and never as a diagnosis. Chart links are labelled 'For reflection' because no research backs transit-mood links._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| M5_Patterns | Patterns unlocked | 390×844 | [html](boards/M5_Patterns.dc.html) | [png](screens/m5/M5_Patterns.png) |
| M5_PatternsLocked | Patterns locked | 390×844 | [html](boards/M5_PatternsLocked.dc.html) | [png](screens/m5/M5_PatternsLocked.png) |
| M5_PatternsNone | No clear pattern yet | 390×844 | [html](boards/M5_PatternsNone.dc.html) | [png](screens/m5/M5_PatternsNone.png) |
| M5_Search | Search | 390×844 | [html](boards/M5_Search.dc.html) | [png](screens/m5/M5_Search.png) |
| M5_SearchNone | Search, nothing found | 390×844 | [html](boards/M5_SearchNone.dc.html) | [png](screens/m5/M5_SearchNone.png) |
| M5_Loading | Loading | 390×844 | [html](boards/M5_Loading.dc.html) | [png](screens/m5/M5_Loading.png) |

## M6 · Explore

_Explore: tarot spread, numbers, dream reflection and City & WFH vibe, with location and failure states._


_Explore. The lighter, playful side. Each tile says how seriously to take it: tarot and dreams are 'For reflection', numerology is 'Just for fun', City & WFH vibe comes from today's transits._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| M6_Explore | Explore hub | 390×844 | [html](boards/M6_Explore.dc.html) | [png](screens/m6/M6_Explore.png) |
| M6_Tarot | Tarot, ready to draw | 390×844 | [html](boards/M6_Tarot.dc.html) | [png](screens/m6/M6_Tarot.png) |
| M6_TarotOne | Tarot, one drawn | 390×844 | [html](boards/M6_TarotOne.dc.html) | [png](screens/m6/M6_TarotOne.png) |
| M6_TarotAll | Tarot, full reading | 390×844 | [html](boards/M6_TarotAll.dc.html) | [png](screens/m6/M6_TarotAll.png) |
| M6_Numbers | Numbers | 390×844 | [html](boards/M6_Numbers.dc.html) | [png](screens/m6/M6_Numbers.png) |

_Dreams and City & WFH vibe. Dreams are interpreted as reflection, never as omens. City vibe needs a city, not live location: we ask once, and a typed city works just as well._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| M6_Dream | Dream, write | 390×844 | [html](boards/M6_Dream.dc.html) | [png](screens/m6/M6_Dream.png) |
| M6_DreamLoading | Dream, reflecting | 390×844 | [html](boards/M6_DreamLoading.dc.html) | [png](screens/m6/M6_DreamLoading.png) |
| M6_DreamResult | Dream, reflection | 390×844 | [html](boards/M6_DreamResult.dc.html) | [png](screens/m6/M6_DreamResult.png) |
| M6_DreamError | Dream, failed | 390×844 | [html](boards/M6_DreamError.dc.html) | [png](screens/m6/M6_DreamError.png) |
| M6_City | City & WFH vibe | 390×844 | [html](boards/M6_City.dc.html) | [png](screens/m6/M6_City.png) |
| M6_CityPick | City, choose | 390×844 | [html](boards/M6_CityPick.dc.html) | [png](screens/m6/M6_CityPick.png) |
| M6_CityDenied | Location denied | 390×844 | [html](boards/M6_CityDenied.dc.html) | [png](screens/m6/M6_CityDenied.png) |

_A good time to talk. Pick what the talk is about; we look at both charts, today's Moon, Rahu Kaal and the coming 14 days for your city. Labelled Tradition: timing can help you both feel ready, but how you talk matters more, so every result links to Practise._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| M6_Talk | Talk timing, pick a topic | 390×844 | [html](boards/M6_Talk.dc.html) | [png](screens/m6/M6_Talk.png) |
| M6_TalkPicked | Talk timing, topic picked | 390×844 | [html](boards/M6_TalkPicked.dc.html) | [png](screens/m6/M6_TalkPicked.png) |
| M6_TalkLoading | Talk timing, working | 390×844 | [html](boards/M6_TalkLoading.dc.html) | [png](screens/m6/M6_TalkLoading.png) |
| M6_TalkResult | Talk timing, result | 390×844 | [html](boards/M6_TalkResult.dc.html) | [png](screens/m6/M6_TalkResult.png) |
| M6_TalkReminder | Talk timing, reminder set | 390×844 | [html](boards/M6_TalkReminder.dc.html) | [png](screens/m6/M6_TalkReminder.png) |
| M6_TalkNone | Talk timing, no standout days | 390×844 | [html](boards/M6_TalkNone.dc.html) | [png](screens/m6/M6_TalkNone.png) |
| M6_TalkError | Talk timing, failed | 390×844 | [html](boards/M6_TalkError.dc.html) | [png](screens/m6/M6_TalkError.png) |

## M7 · You, privacy and safety

_You: partner sharing, preferences, reminders, streak settings, DPDP privacy controls, export, delete with 7-day undo, safety, app lock and a light Plus page._


_You. Profile, partner and preferences in one calm list. Changing birth details or tradition warns that scores will change before it happens._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| M7_You | You | 390×844 | [html](boards/M7_You.dc.html) | [png](screens/m7/M7_You.png) |
| M7_Partner | Partner | 390×844 | [html](boards/M7_Partner.dc.html) | [png](screens/m7/M7_Partner.png) |
| M7_Unlink | Unlink confirm | 390×844 | [html](boards/M7_Unlink.dc.html) | [png](screens/m7/M7_Unlink.png) |
| M7_Birth | Edit birth details | 390×844 | [html](boards/M7_Birth.dc.html) | [png](screens/m7/M7_Birth.png) |
| M7_Prefs | Language and lenses | 390×844 | [html](boards/M7_Prefs.dc.html) | [png](screens/m7/M7_Prefs.png) |
| M7_Notify | Reminders | 390×844 | [html](boards/M7_Notify.dc.html) | [png](screens/m7/M7_Notify.png) |
| M7_NotifyOff | Reminders blocked | 390×844 | [html](boards/M7_NotifyOff.dc.html) | [png](screens/m7/M7_NotifyOff.png) |
| M7_Streak | Streak and rest days | 390×844 | [html](boards/M7_Streak.dc.html) | [png](screens/m7/M7_Streak.png) |

_Privacy and data (DPDP). Withdrawing consent is as easy as giving it: same switches as onboarding. Export and delete are self-serve, with a 7-day undo for deletion._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| M7_Privacy | Privacy | 390×844 | [html](boards/M7_Privacy.dc.html) | [png](screens/m7/M7_Privacy.png) |
| M7_Withdraw | Withdraw consent | 390×844 | [html](boards/M7_Withdraw.dc.html) | [png](screens/m7/M7_Withdraw.png) |
| M7_Export | Export, requested | 390×844 | [html](boards/M7_Export.dc.html) | [png](screens/m7/M7_Export.png) |
| M7_ExportReady | Export, ready | 390×844 | [html](boards/M7_ExportReady.dc.html) | [png](screens/m7/M7_ExportReady.png) |
| M7_Delete | Delete account, what goes | 390×844 | [html](boards/M7_Delete.dc.html) | [png](screens/m7/M7_Delete.png) |
| M7_DeleteConfirm | Delete account, confirm | 390×844 | [html](boards/M7_DeleteConfirm.dc.html) | [png](screens/m7/M7_DeleteConfirm.png) |
| M7_Deleted | Account scheduled for deletion | 390×844 | [html](boards/M7_Deleted.dc.html) | [png](screens/m7/M7_Deleted.png) |

_Safety and Plus. Safety is reachable from You and from any Guru reply. Quick exit and app lock protect people whose partner may check their phone. Plus is a light placeholder: free now, paid extras later._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| M7_Safety | Safety | 390×844 | [html](boards/M7_Safety.dc.html) | [png](screens/m7/M7_Safety.png) |
| M7_Lock | App lock | 390×844 | [html](boards/M7_Lock.dc.html) | [png](screens/m7/M7_Lock.png) |
| M7_LockWrong | App lock, wrong PIN | 390×844 | [html](boards/M7_LockWrong.dc.html) | [png](screens/m7/M7_LockWrong.png) |
| M7_Plus | Plus (coming soon) | 390×844 | [html](boards/M7_Plus.dc.html) | [png](screens/m7/M7_Plus.png) |
| M7_SignOut | Sign out | 390×844 | [html](boards/M7_SignOut.dc.html) | [png](screens/m7/M7_SignOut.png) |

## M8 · System states

_App-wide: offline, slow, server error, maintenance, forced update, session expiry, mic blocked, push notifications, inbox and toasts._


_App-wide states. Every error says what happened, that data is safe, and one thing to do. Copy stays calm; no blame, no codes up front._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| M8_NoNet | No internet | 390×844 | [html](boards/M8_NoNet.dc.html) | [png](screens/m8/M8_NoNet.png) |
| M8_Slow | Taking longer | 390×844 | [html](boards/M8_Slow.dc.html) | [png](screens/m8/M8_Slow.png) |
| M8_Error | Something went wrong | 390×844 | [html](boards/M8_Error.dc.html) | [png](screens/m8/M8_Error.png) |
| M8_Maintenance | Maintenance | 390×844 | [html](boards/M8_Maintenance.dc.html) | [png](screens/m8/M8_Maintenance.png) |
| M8_Update | Update required | 390×844 | [html](boards/M8_Update.dc.html) | [png](screens/m8/M8_Update.png) |
| M8_Session | Signed out | 390×844 | [html](boards/M8_Session.dc.html) | [png](screens/m8/M8_Session.png) |
| M8_MicDenied | Microphone blocked | 390×844 | [html](boards/M8_MicDenied.dc.html) | [png](screens/m8/M8_MicDenied.png) |

_Notifications. At most two a day, warm and specific, never guilt. Previews can be hidden for privacy. The bell holds the last 30 days._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| M8_Push | Lock screen | 390×844 | [html](boards/M8_Push.dc.html) | [png](screens/m8/M8_Push.png) |
| M8_PushPrivate | Hidden previews | 390×844 | [html](boards/M8_PushPrivate.dc.html) | [png](screens/m8/M8_PushPrivate.png) |
| M8_Inbox | Inbox | 390×844 | [html](boards/M8_Inbox.dc.html) | [png](screens/m8/M8_Inbox.png) |
| M8_InboxEmpty | Inbox empty | 390×844 | [html](boards/M8_InboxEmpty.dc.html) | [png](screens/m8/M8_InboxEmpty.png) |
| M8_Toasts | Toasts and banners | 390×844 | [html](boards/M8_Toasts.dc.html) | [png](screens/m8/M8_Toasts.png) |

## W1 · Web: Sign in and onboarding


_Sign in. A split screen on web: the illustration and promise on the left, a short form on the right. Phone OTP is the default in India, Google second, invite code one click away. Every error keeps what the person typed._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| W1_Welcome | Welcome | 1440×960 | [html](boards/W1_Welcome.dc.html) | [png](screens/w1/W1_Welcome.png) |
| W1_Phone | Phone, typed | 1440×960 | [html](boards/W1_Phone.dc.html) | [png](screens/w1/W1_Phone.png) |
| W1_PhoneError | Phone, invalid | 1440×960 | [html](boards/W1_PhoneError.dc.html) | [png](screens/w1/W1_PhoneError.png) |
| W1_PhoneSending | Phone, sending | 1440×960 | [html](boards/W1_PhoneSending.dc.html) | [png](screens/w1/W1_PhoneSending.png) |
| W1_OTP | Code, waiting | 1440×960 | [html](boards/W1_OTP.dc.html) | [png](screens/w1/W1_OTP.png) |
| W1_OTPChecking | Code, checking | 1440×960 | [html](boards/W1_OTPChecking.dc.html) | [png](screens/w1/W1_OTPChecking.png) |
| W1_OTPWrong | Code, wrong | 1440×960 | [html](boards/W1_OTPWrong.dc.html) | [png](screens/w1/W1_OTPWrong.png) |
| W1_OTPLocked | Code, locked | 1440×960 | [html](boards/W1_OTPLocked.dc.html) | [png](screens/w1/W1_OTPLocked.png) |

_Setting up. Same slim top bar as the rest of the web app: the four steps sit in the middle as a progress trail (Your data, Birth details, Lenses, Partner), with time left, language and Finish later on the right. Each step asks one thing on the left, with an indigo companion on the right: a Surya Chandra pose and why we ask. Language is picked on Welcome and changed from the top bar, so it is no longer its own step. The DPDP notice still comes before any birth details._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| W1_Consent | Consent notice | 1440×960 | [html](boards/W1_Consent.dc.html) | [png](screens/w1/W1_Consent.png) |
| W1_Language | Language menu | 1440×960 | [html](boards/W1_Language.dc.html) | [png](screens/w1/W1_Language.png) |
| W1_Birth | Birth, empty | 1440×960 | [html](boards/W1_Birth.dc.html) | [png](screens/w1/W1_Birth.png) |
| W1_BirthErrors | Birth, errors | 1440×960 | [html](boards/W1_BirthErrors.dc.html) | [png](screens/w1/W1_BirthErrors.png) |
| W1_BirthFilled | Birth, filled | 1440×960 | [html](boards/W1_BirthFilled.dc.html) | [png](screens/w1/W1_BirthFilled.png) |
| W1_PlaceSearch | Place search | 1440×960 | [html](boards/W1_PlaceSearch.dc.html) | [png](screens/w1/W1_PlaceSearch.png) |
| W1_PlaceNone | Place, no results | 1440×960 | [html](boards/W1_PlaceNone.dc.html) | [png](screens/w1/W1_PlaceNone.png) |
| W1_PlaceOffline | Place, can't search | 1440×960 | [html](boards/W1_PlaceOffline.dc.html) | [png](screens/w1/W1_PlaceOffline.png) |
| W1_BirthTimeUnknown | Unknown birth time | 1440×960 | [html](boards/W1_BirthTimeUnknown.dc.html) | [png](screens/w1/W1_BirthTimeUnknown.png) |
| W1_Under18 | Under 18 | 1440×960 | [html](boards/W1_Under18.dc.html) | [png](screens/w1/W1_Under18.png) |

_Lenses and the first chart. Picking a lens is the first choice that feels like play, shown side by side. Computing has a real wait, so it says what is happening, then reveals the chart in the indigo hero._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| W1_Lens | Pick lenses | 1440×960 | [html](boards/W1_Lens.dc.html) | [png](screens/w1/W1_Lens.png) |
| W1_Computing | Computing chart | 1440×960 | [html](boards/W1_Computing.dc.html) | [png](screens/w1/W1_Computing.png) |
| W1_ChartReady | Chart ready | 1440×960 | [html](boards/W1_ChartReady.dc.html) | [png](screens/w1/W1_ChartReady.png) |
| W1_ChartError | Chart failed | 1440×960 | [html](boards/W1_ChartError.dc.html) | [png](screens/w1/W1_ChartError.png) |
| W1_ChartAmbiguous | Clock change | 1440×960 | [html](boards/W1_ChartAmbiguous.dc.html) | [png](screens/w1/W1_ChartAmbiguous.png) |

_Three kinds of users. Quick check (bottom row) needs no account. Solo daily: the partner step leads with “Add my person” (their details only) or “Just me for now”, and both feel complete. Both partners: invites are optional, offered after the match and from Today, never a required step. The invite, join and waiting screens here are reached that way._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| W1_PartnerChoice | Who’s in your orbit | 1440×960 | [html](boards/W1_PartnerChoice.dc.html) | [png](screens/w1/W1_PartnerChoice.png) |
| W1_Invite | Invite partner | 1440×960 | [html](boards/W1_Invite.dc.html) | [png](screens/w1/W1_Invite.png) |
| W1_SoloConfirm | Skip partner | 1440×960 | [html](boards/W1_SoloConfirm.dc.html) | [png](screens/w1/W1_SoloConfirm.png) |
| W1_Waiting | Waiting for partner | 1440×960 | [html](boards/W1_Waiting.dc.html) | [png](screens/w1/W1_Waiting.png) |
| W1_JoinCode | Join, enter code | 1440×960 | [html](boards/W1_JoinCode.dc.html) | [png](screens/w1/W1_JoinCode.png) |
| W1_JoinChecking | Join, checking | 1440×960 | [html](boards/W1_JoinChecking.dc.html) | [png](screens/w1/W1_JoinChecking.png) |
| W1_JoinInvalid | Join, bad code | 1440×960 | [html](boards/W1_JoinInvalid.dc.html) | [png](screens/w1/W1_JoinInvalid.png) |
| W1_JoinExpired | Join, expired | 1440×960 | [html](boards/W1_JoinExpired.dc.html) | [png](screens/w1/W1_JoinExpired.png) |
| W1_JoinTaken | Join, already linked | 1440×960 | [html](boards/W1_JoinTaken.dc.html) | [png](screens/w1/W1_JoinTaken.png) |
| W1_PartnerConsent | Partner sees invite | 1440×960 | [html](boards/W1_PartnerConsent.dc.html) | [png](screens/w1/W1_PartnerConsent.png) |
| W1_Linked | Linked | 1440×960 | [html](boards/W1_Linked.dc.html) | [png](screens/w1/W1_Linked.png) |
| W1_Notify | Notification ask | 1440×960 | [html](boards/W1_Notify.dc.html) | [png](screens/w1/W1_Notify.png) |

_Partner, added by you. For a partner who isn’t on OrbitUs yet: only nickname, birth date, time (or unknown) and city. They power match, the daily suite and Guru’s match facts, never journal, quiz or traits. You confirm you have their okay (DPDP); they can later claim it, correct it or have it removed._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| W1_PartnerForm | Their details | 1440×960 | [html](boards/W1_PartnerForm.dc.html) | [png](screens/w1/W1_PartnerForm.png) |
| W1_PartnerFormErrors | Their details, errors | 1440×960 | [html](boards/W1_PartnerFormErrors.dc.html) | [png](screens/w1/W1_PartnerFormErrors.png) |
| W1_PartnerPermissionEmpty | Permission, not ticked | 1440×960 | [html](boards/W1_PartnerPermissionEmpty.dc.html) | [png](screens/w1/W1_PartnerPermissionEmpty.png) |
| W1_PartnerPermission | Permission, ticked | 1440×960 | [html](boards/W1_PartnerPermission.dc.html) | [png](screens/w1/W1_PartnerPermission.png) |
| W1_PartnerAdded | Match ready, added by you | 1440×960 | [html](boards/W1_PartnerAdded.dc.html) | [png](screens/w1/W1_PartnerAdded.png) |
| W1_PartnerClaim | Partner claims profile | 1440×960 | [html](boards/W1_PartnerClaim.dc.html) | [png](screens/w1/W1_PartnerClaim.png) |
| W1_PartnerCorrected | Partner fixed details | 1440×960 | [html](boards/W1_PartnerCorrected.dc.html) | [png](screens/w1/W1_PartnerCorrected.png) |
| W1_PartnerManage | Manage added partner | 1440×1100 | [html](boards/W1_PartnerManage.dc.html) | [png](screens/w1/W1_PartnerManage.png) |
| W1_PartnerRemove | Remove added partner | 1440×1100 | [html](boards/W1_PartnerRemove.dc.html) | [png](screens/w1/W1_PartnerRemove.png) |

_Quick match, no account. For people who only want to check a match once. Two people’s birth details on one page, result straight away, nothing stored. Saving asks for sign-in and the other person’s okay (DPDP), then skips straight to consent and the match with details filled in. Reached from Welcome and the landing page._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| W1_QuickCheck | Quick match, form | 1440×960 | [html](boards/W1_QuickCheck.dc.html) | [png](screens/w1/W1_QuickCheck.png) |
| W1_QuickResult | Quick match, result | 1440×960 | [html](boards/W1_QuickResult.dc.html) | [png](screens/w1/W1_QuickResult.png) |
| W1_QuickSave | Quick match, save | 1440×960 | [html](boards/W1_QuickSave.dc.html) | [png](screens/w1/W1_QuickSave.png) |

## W2 · Web: Today


_The daily loop, about 3 minutes. On web the reading opens as its own article page, and the smaller steps (habit, check-in, card) open in a side panel so Today stays visible behind them. Esc closes a panel._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| W2_Today | Today, fresh morning | 1440×1360 | [html](boards/W2_Today.dc.html) | [png](screens/w2/W2_Today.png) |
| W2_Reading | Step 1, reading (article) | 1440×1300 | [html](boards/W2_Reading.dc.html) | [png](screens/w2/W2_Reading.png) |
| W2_Habit | Step 2, habit (side panel) | 1440×1360 | [html](boards/W2_Habit.dc.html) | [png](screens/w2/W2_Habit.png) |
| W2_CheckIn | Step 3, check-in (side panel) | 1440×1360 | [html](boards/W2_CheckIn.dc.html) | [png](screens/w2/W2_CheckIn.png) |
| W2_Tarot | Step 4, card face down (side panel) | 1440×1360 | [html](boards/W2_Tarot.dc.html) | [png](screens/w2/W2_Tarot.png) |
| W2_TarotOpen | Step 4, card turned (side panel) | 1440×1360 | [html](boards/W2_TarotOpen.dc.html) | [png](screens/w2/W2_TarotOpen.png) |
| W2_TodayProgress | Today, 2 of 4 | 1440×1360 | [html](boards/W2_TodayProgress.dc.html) | [png](screens/w2/W2_TodayProgress.png) |
| W2_StepDone | Step done, toast | 1440×1360 | [html](boards/W2_StepDone.dc.html) | [png](screens/w2/W2_StepDone.png) |

_Finishing. The streak counts only when both finish. Celebrations take the full page for a moment, then hand back to Today. No points or leaderboards._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| W2_Celebrate | Both finished | 1440×900 | [html](boards/W2_Celebrate.dc.html) | [png](screens/w2/W2_Celebrate.png) |
| W2_Done | Done for today | 1440×1360 | [html](boards/W2_Done.dc.html) | [png](screens/w2/W2_Done.png) |
| W2_WaitPartner | You finished, partner hasn't | 1440×1360 | [html](boards/W2_WaitPartner.dc.html) | [png](screens/w2/W2_WaitPartner.png) |
| W2_Nudged | Nudge sent | 1440×1360 | [html](boards/W2_Nudged.dc.html) | [png](screens/w2/W2_Nudged.png) |
| W2_Saptapadi | Milestone, 21 days | 1440×900 | [html](boards/W2_Saptapadi.dc.html) | [png](screens/w2/W2_Saptapadi.png) |
| W2_SundayRecap | Sunday recap | 1440×1000 | [html](boards/W2_SundayRecap.dc.html) | [png](screens/w2/W2_SundayRecap.png) |

_Variants. Solo users get the full loop with an invite in place of the partner row. Rest days protect the streak (2 a month). A missed day is never shamed. Streaks can be hidden. In Hindi every label changes, not just the reading._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| W2_TodaySolo | Solo, no partner | 1440×1360 | [html](boards/W2_TodaySolo.dc.html) | [png](screens/w2/W2_TodaySolo.png) |
| W2_RestDay | Rest day | 1440×1360 | [html](boards/W2_RestDay.dc.html) | [png](screens/w2/W2_RestDay.png) |
| W2_Missed | Back after a gap | 1440×1360 | [html](boards/W2_Missed.dc.html) | [png](screens/w2/W2_Missed.png) |
| W2_TodayHindi | Hindi | 1440×1360 | [html](boards/W2_TodayHindi.dc.html) | [png](screens/w2/W2_TodayHindi.png) |
| W2_NoStreak | Streaks hidden | 1440×1360 | [html](boards/W2_NoStreak.dc.html) | [png](screens/w2/W2_NoStreak.png) |
| W2_TodayAdded | Partner added by you | 1440×1360 | [html](boards/W2_TodayAdded.dc.html) | [png](screens/w2/W2_TodayAdded.png) |

_Loading and errors. Skeletons follow the real web layout. Offline shows today's saved reading. A failed part fails alone, with a retry; the rest of the page works._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| W2_Loading | Loading | 1440×1360 | [html](boards/W2_Loading.dc.html) | [png](screens/w2/W2_Loading.png) |
| W2_Offline | Offline | 1440×1360 | [html](boards/W2_Offline.dc.html) | [png](screens/w2/W2_Offline.png) |
| W2_ReadingError | Reading failed | 1440×1360 | [html](boards/W2_ReadingError.dc.html) | [png](screens/w2/W2_ReadingError.png) |
| W2_Approx | Approximate birth time | 1440×1300 | [html](boards/W2_Approx.dc.html) | [png](screens/w2/W2_Approx.png) |
| W2_Late | Late, orbit almost over | 1440×1360 | [html](boards/W2_Late.dc.html) | [png](screens/w2/W2_Late.png) |

_Listen and share. The reading plays aloud in its own language with pause and speed; Space toggles play. Today's line can be copied or sent on WhatsApp. On web, WhatsApp opens WhatsApp Web or the desktop app; we never see the chat._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| W2_ReadingListen | Reading, playing aloud | 1440×1300 | [html](boards/W2_ReadingListen.dc.html) | [png](screens/w2/W2_ReadingListen.png) |
| W2_ReadingPaused | Reading, paused | 1440×1300 | [html](boards/W2_ReadingPaused.dc.html) | [png](screens/w2/W2_ReadingPaused.png) |
| W2_ReadingAudioLoad | Reading, preparing voice | 1440×1300 | [html](boards/W2_ReadingAudioLoad.dc.html) | [png](screens/w2/W2_ReadingAudioLoad.png) |
| W2_ReadingAudioError | Reading, audio failed | 1440×1300 | [html](boards/W2_ReadingAudioError.dc.html) | [png](screens/w2/W2_ReadingAudioError.png) |
| W2_LineCopied | Today's line copied | 1440×1300 | [html](boards/W2_LineCopied.dc.html) | [png](screens/w2/W2_LineCopied.png) |
| W2_LineShare | Share line on WhatsApp | 1440×1300 | [html](boards/W2_LineShare.dc.html) | [png](screens/w2/W2_LineShare.png) |

## W3 · Web: Match


_Three lenses, one couple. On web the list and the explanation sit side by side: pick a koota on the left and the right panel shows tradition and research together, with no extra screen. Traditions that disagree (Manglik, Gana tables) are shown openly._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| W3_Match | Vedic, Nadi open | 1440×1100 | [html](boards/W3_Match.dc.html) | [png](screens/w3/W3_Match.png) |
| W3_Koota | Vedic, another koota open | 1440×1100 | [html](boards/W3_Koota.dc.html) | [png](screens/w3/W3_Koota.png) |
| W3_Manglik | Manglik, traditions differ | 1440×1100 | [html](boards/W3_Manglik.dc.html) | [png](screens/w3/W3_Manglik.png) |
| W3_Tradition | Tradition settings (dialog) | 1440×1100 | [html](boards/W3_Tradition.dc.html) | [png](screens/w3/W3_Tradition.png) |
| W3_Western | Western | 1440×940 | [html](boards/W3_Western.dc.html) | [png](screens/w3/W3_Western.png) |
| W3_Health | Relationship health | 1440×1100 | [html](boards/W3_Health.dc.html) | [png](screens/w3/W3_Health.png) |

_The relationship-health quiz opens as a calm focus page: no side panels, one question at a time, number keys 1 to 5 answer. Answers are private; results appear only when both finish._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| W3_QuizIntro | Quiz intro | 1440×900 | [html](boards/W3_QuizIntro.dc.html) | [png](screens/w3/W3_QuizIntro.png) |
| W3_QuizQ | Quiz question | 1440×900 | [html](boards/W3_QuizQ.dc.html) | [png](screens/w3/W3_QuizQ.png) |
| W3_QuizWait | Quiz, waiting on partner | 1440×900 | [html](boards/W3_QuizWait.dc.html) | [png](screens/w3/W3_QuizWait.png) |
| W3_QuizSaved | Quiz, paused | 1440×900 | [html](boards/W3_QuizSaved.dc.html) | [png](screens/w3/W3_QuizSaved.png) |

_States. No partner yet, partner without details, rescoring, failure, and a lower score shown with care: never 'incompatible', always what to work on._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| W3_NoPartner | No partner yet | 1440×900 | [html](boards/W3_NoPartner.dc.html) | [png](screens/w3/W3_NoPartner.png) |
| W3_PartnerPending | Partner joined, details pending | 1440×900 | [html](boards/W3_PartnerPending.dc.html) | [png](screens/w3/W3_PartnerPending.png) |
| W3_Rescoring | Rescoring | 1440×1100 | [html](boards/W3_Rescoring.dc.html) | [png](screens/w3/W3_Rescoring.png) |
| W3_Error | Match failed | 1440×900 | [html](boards/W3_Error.dc.html) | [png](screens/w3/W3_Error.png) |
| W3_Low | Lower score, with care | 1440×1100 | [html](boards/W3_Low.dc.html) | [png](screens/w3/W3_Low.png) |
| W3_Share | Share match (dialog) | 1440×1100 | [html](boards/W3_Share.dc.html) | [png](screens/w3/W3_Share.png) |
| W3_HealthAdded | Health, partner added by you | 1440×900 | [html](boards/W3_HealthAdded.dc.html) | [png](screens/w3/W3_HealthAdded.png) |

_Try a situation. Built from both partners' quiz answers, never from sun signs. On web the six situations sit in a grid; the result reads left to right: each of you, where you collide, then 3 steps and a link to Practise._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| W3_Sim | Situations, pick one | 1440×900 | [html](boards/W3_Sim.dc.html) | [png](screens/w3/W3_Sim.png) |
| W3_SimLoading | Situations, working | 1440×900 | [html](boards/W3_SimLoading.dc.html) | [png](screens/w3/W3_SimLoading.png) |
| W3_SimResult | Situations, a fight | 1440×1000 | [html](boards/W3_SimResult.dc.html) | [png](screens/w3/W3_SimResult.png) |
| W3_SimNeedsQuiz | Situations, quiz not done | 1440×900 | [html](boards/W3_SimNeedsQuiz.dc.html) | [png](screens/w3/W3_SimNeedsQuiz.png) |
| W3_SimError | Situations, failed | 1440×900 | [html](boards/W3_SimError.dc.html) | [png](screens/w3/W3_SimError.png) |

_Porutham, the South Indian view: 10 checks that agree or don't, instead of 36 points. Same list-and-detail layout as the kootas. Rajju and Vedha are called out because many families treat them as key._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| W3_Porutham | Porutham, 10 checks | 1440×1200 | [html](boards/W3_Porutham.dc.html) | [png](screens/w3/W3_Porutham.png) |
| W3_Rajju | Porutham, Rajju open | 1440×1200 | [html](boards/W3_Rajju.dc.html) | [png](screens/w3/W3_Rajju.png) |
| W3_PoruthamApprox | Porutham, birth time unknown | 1440×1200 | [html](boards/W3_PoruthamApprox.dc.html) | [png](screens/w3/W3_PoruthamApprox.png) |

## W4 · Web: Guru and Practise


_Guru on web is three panes: past chats on the left, the conversation in a readable 680px column, and what Guru used on the right, so sources are always visible instead of hidden under each answer. Keyboard first: ↵ sends, ⇧↵ new line, ⌘K jumps here from anywhere._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| W4_Guru | Guru, first open | 1440×1000 | [html](boards/W4_Guru.dc.html) | [png](screens/w4/W4_Guru.png) |
| W4_Chat | Chat | 1440×1000 | [html](boards/W4_Chat.dc.html) | [png](screens/w4/W4_Chat.png) |
| W4_Typing | Guru thinking | 1440×1000 | [html](boards/W4_Typing.dc.html) | [png](screens/w4/W4_Typing.png) |
| W4_Streaming | Answer streaming | 1440×1000 | [html](boards/W4_Streaming.dc.html) | [png](screens/w4/W4_Streaming.png) |
| W4_SendFailed | Message didn't send | 1440×1000 | [html](boards/W4_SendFailed.dc.html) | [png](screens/w4/W4_SendFailed.png) |
| W4_Voice | Voice, listening | 1440×1000 | [html](boards/W4_Voice.dc.html) | [png](screens/w4/W4_Voice.png) |
| W4_Hinglish | Hinglish | 1440×1000 | [html](boards/W4_Hinglish.dc.html) | [png](screens/w4/W4_Hinglish.png) |
| W4_History | Past chats | 1440×1000 | [html](boards/W4_History.dc.html) | [png](screens/w4/W4_History.png) |
| W4_HistoryEmpty | No past chats | 1440×1000 | [html](boards/W4_HistoryEmpty.dc.html) | [png](screens/w4/W4_HistoryEmpty.png) |

_Safety and limits. If someone mentions self-harm or abuse, Guru stops coaching and the right pane becomes Support now with Indian helplines; no astrology in that moment. Medical, legal and money decisions get a pointer, not an answer. The daily limit is soft and friendly._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| W4_Distress | Distress detected | 1440×1000 | [html](boards/W4_Distress.dc.html) | [png](screens/w4/W4_Distress.png) |
| W4_Abuse | Abuse mentioned | 1440×1000 | [html](boards/W4_Abuse.dc.html) | [png](screens/w4/W4_Abuse.png) |
| W4_OffTopic | Outside Guru's lane | 1440×1000 | [html](boards/W4_OffTopic.dc.html) | [png](screens/w4/W4_OffTopic.png) |
| W4_Feedback | Rate an answer | 1440×1000 | [html](boards/W4_Feedback.dc.html) | [png](screens/w4/W4_Feedback.png) |
| W4_Limit | Daily limit | 1440×1000 | [html](boards/W4_Limit.dc.html) | [png](screens/w4/W4_Limit.png) |
| W4_GuruError | Guru unavailable | 1440×1000 | [html](boards/W4_GuruError.dc.html) | [png](screens/w4/W4_GuruError.png) |

_Practise. Rehearse a hard talk with an AI version of your partner, built from his chart and your journal, then get kind, specific feedback. On web the coach sits beside the chat, so hints don’t interrupt. Always marked as practice, never as the real Arjun._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| W4_PracticeSetup | Practise, pick a talk | 1440×1000 | [html](boards/W4_PracticeSetup.dc.html) | [png](screens/w4/W4_PracticeSetup.png) |
| W4_Practice | Practise, talking | 1440×1000 | [html](boards/W4_Practice.dc.html) | [png](screens/w4/W4_Practice.png) |
| W4_PracticeScoring | Practise, writing feedback | 1440×1000 | [html](boards/W4_PracticeScoring.dc.html) | [png](screens/w4/W4_PracticeScoring.png) |
| W4_PracticeFeedback | Practise, feedback | 1440×1100 | [html](boards/W4_PracticeFeedback.dc.html) | [png](screens/w4/W4_PracticeFeedback.png) |

_Read aloud. Every finished answer has Listen. It speaks in the answer’s language, so Hinglish sounds like Hinglish. One answer plays at a time. If the voice fails, the text is all there._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| W4_Listen | Answer playing aloud | 1440×1000 | [html](boards/W4_Listen.dc.html) | [png](screens/w4/W4_Listen.png) |
| W4_ListenLoading | Preparing the voice | 1440×1000 | [html](boards/W4_ListenLoading.dc.html) | [png](screens/w4/W4_ListenLoading.png) |
| W4_ListenError | Voice failed | 1440×1000 | [html](boards/W4_ListenError.dc.html) | [png](screens/w4/W4_ListenError.png) |
| W4_ListenHinglish | Hinglish answer playing | 1440×1000 | [html](boards/W4_ListenHinglish.dc.html) | [png](screens/w4/W4_ListenHinglish.png) |

## W5 · Web: Journal


_Journal on web: the list on the left, the entry as a readable page in the middle, and patterns on the right. Private by default; sharing is per entry and Arjun only ever sees entries you share. / focuses search, N starts a new entry, ⌘↵ saves._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| W5_Journal | Entries, patterns open | 1440×1000 | [html](boards/W5_Journal.dc.html) | [png](screens/w5/W5_Journal.png) |
| W5_Entry | Read a private entry | 1440×1000 | [html](boards/W5_Entry.dc.html) | [png](screens/w5/W5_Entry.png) |
| W5_New | New entry | 1440×1000 | [html](boards/W5_New.dc.html) | [png](screens/w5/W5_New.png) |
| W5_Saved | Saved | 1440×1000 | [html](boards/W5_Saved.dc.html) | [png](screens/w5/W5_Saved.png) |
| W5_Queued | Saved offline | 1440×1000 | [html](boards/W5_Queued.dc.html) | [png](screens/w5/W5_Queued.png) |
| W5_Delete | Delete entry | 1440×1000 | [html](boards/W5_Delete.dc.html) | [png](screens/w5/W5_Delete.png) |
| W5_Empty | Empty | 1440×1000 | [html](boards/W5_Empty.dc.html) | [png](screens/w5/W5_Empty.png) |

_Patterns and search. Patterns get their own page on web: evidence counts, a 4-week mood chart and one habit to try. Only shown with enough data and never as a diagnosis. Chart links are labelled For reflection, because no research backs transit-mood links._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| W5_Patterns | Patterns unlocked | 1440×1000 | [html](boards/W5_Patterns.dc.html) | [png](screens/w5/W5_Patterns.png) |
| W5_PatternsLocked | Patterns locked | 1440×1000 | [html](boards/W5_PatternsLocked.dc.html) | [png](screens/w5/W5_PatternsLocked.png) |
| W5_PatternsNone | No clear pattern yet | 1440×1000 | [html](boards/W5_PatternsNone.dc.html) | [png](screens/w5/W5_PatternsNone.png) |
| W5_Search | Search | 1440×1000 | [html](boards/W5_Search.dc.html) | [png](screens/w5/W5_Search.png) |
| W5_SearchNone | Search, nothing found | 1440×1000 | [html](boards/W5_SearchNone.dc.html) | [png](screens/w5/W5_SearchNone.png) |
| W5_Loading | Loading | 1440×1000 | [html](boards/W5_Loading.dc.html) | [png](screens/w5/W5_Loading.png) |

## W6 · Web: Explore


_Explore hub and Tarot. A browse grid on web, with one featured tool. Each tile says how seriously to take it: tarot and dreams are For reflection, numbers are Just for fun, City vibe and timing come from charts or tradition._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| W6_Explore | Explore hub | 1440×1240 | [html](boards/W6_Explore.dc.html) | [png](screens/w6/W6_Explore.png) |
| W6_Tarot | Tarot, ready to draw | 1440×1000 | [html](boards/W6_Tarot.dc.html) | [png](screens/w6/W6_Tarot.png) |
| W6_TarotOne | Tarot, one drawn | 1440×1000 | [html](boards/W6_TarotOne.dc.html) | [png](screens/w6/W6_TarotOne.png) |
| W6_TarotAll | Tarot, full reading | 1440×1000 | [html](boards/W6_TarotAll.dc.html) | [png](screens/w6/W6_TarotAll.png) |
| W6_Numbers | Numbers | 1440×1000 | [html](boards/W6_Numbers.dc.html) | [png](screens/w6/W6_Numbers.png) |

_Dreams and City & WFH vibe. Dreams are read as reflection, never as omens, and aren’t saved unless you choose. City vibe needs a city, not live location: we ask once, and a typed city works just as well._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| W6_Dream | Dream, write | 1440×1000 | [html](boards/W6_Dream.dc.html) | [png](screens/w6/W6_Dream.png) |
| W6_DreamLoading | Dream, reflecting | 1440×1000 | [html](boards/W6_DreamLoading.dc.html) | [png](screens/w6/W6_DreamLoading.png) |
| W6_DreamResult | Dream, reflection | 1440×1000 | [html](boards/W6_DreamResult.dc.html) | [png](screens/w6/W6_DreamResult.png) |
| W6_DreamError | Dream, failed | 1440×1000 | [html](boards/W6_DreamError.dc.html) | [png](screens/w6/W6_DreamError.png) |
| W6_City | City & WFH vibe | 1440×1000 | [html](boards/W6_City.dc.html) | [png](screens/w6/W6_City.png) |
| W6_CityPick | City, choose | 1440×1000 | [html](boards/W6_CityPick.dc.html) | [png](screens/w6/W6_CityPick.png) |
| W6_CityDenied | Location denied | 1440×1000 | [html](boards/W6_CityDenied.dc.html) | [png](screens/w6/W6_CityDenied.png) |

_A good time to talk. Pick a topic; we look at both charts, today’s Moon, Rahu Kaal and the next 14 days for your city. Labelled Tradition: timing can help you both feel ready, but how you talk matters more, so every result links to Practise._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| W6_Talk | Talk timing, pick a topic | 1440×1000 | [html](boards/W6_Talk.dc.html) | [png](screens/w6/W6_Talk.png) |
| W6_TalkPicked | Talk timing, topic picked | 1440×1000 | [html](boards/W6_TalkPicked.dc.html) | [png](screens/w6/W6_TalkPicked.png) |
| W6_TalkLoading | Talk timing, working | 1440×1000 | [html](boards/W6_TalkLoading.dc.html) | [png](screens/w6/W6_TalkLoading.png) |
| W6_TalkResult | Talk timing, result | 1440×1080 | [html](boards/W6_TalkResult.dc.html) | [png](screens/w6/W6_TalkResult.png) |
| W6_TalkReminder | Talk timing, reminder set | 1440×1080 | [html](boards/W6_TalkReminder.dc.html) | [png](screens/w6/W6_TalkReminder.png) |
| W6_TalkNone | Talk timing, no standout days | 1440×1000 | [html](boards/W6_TalkNone.dc.html) | [png](screens/w6/W6_TalkNone.png) |
| W6_TalkError | Talk timing, failed | 1440×1000 | [html](boards/W6_TalkError.dc.html) | [png](screens/w6/W6_TalkError.png) |

## W7 · Web: You


_You on web is a settings page: sections on the left, the chosen section on the right, every change saved as you go. Changing birth details or tradition warns that scores will change before it happens._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| W7_You | You | 1440×1100 | [html](boards/W7_You.dc.html) | [png](screens/w7/W7_You.png) |
| W7_SignOut | Sign out | 1440×1100 | [html](boards/W7_SignOut.dc.html) | [png](screens/w7/W7_SignOut.png) |
| W7_Partner | Partner | 1440×1100 | [html](boards/W7_Partner.dc.html) | [png](screens/w7/W7_Partner.png) |
| W7_Unlink | Unlink confirm | 1440×1100 | [html](boards/W7_Unlink.dc.html) | [png](screens/w7/W7_Unlink.png) |
| W7_Birth | Edit birth details | 1440×1100 | [html](boards/W7_Birth.dc.html) | [png](screens/w7/W7_Birth.png) |
| W7_Prefs | Language and lenses | 1440×1100 | [html](boards/W7_Prefs.dc.html) | [png](screens/w7/W7_Prefs.png) |
| W7_Notify | Reminders | 1440×1100 | [html](boards/W7_Notify.dc.html) | [png](screens/w7/W7_Notify.png) |
| W7_NotifyOff | Reminders blocked | 1440×1100 | [html](boards/W7_NotifyOff.dc.html) | [png](screens/w7/W7_NotifyOff.png) |
| W7_Streak | Streak and rest days | 1440×1100 | [html](boards/W7_Streak.dc.html) | [png](screens/w7/W7_Streak.png) |

_Privacy and data (DPDP). Withdrawing consent is as easy as giving it: the same switches as onboarding. Export and delete are self-serve, with a 7-day undo for deletion. Data stored in Singapore, never sold._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| W7_Privacy | Privacy | 1440×1100 | [html](boards/W7_Privacy.dc.html) | [png](screens/w7/W7_Privacy.png) |
| W7_Withdraw | Withdraw consent | 1440×1100 | [html](boards/W7_Withdraw.dc.html) | [png](screens/w7/W7_Withdraw.png) |
| W7_Export | Export, requested | 1440×1100 | [html](boards/W7_Export.dc.html) | [png](screens/w7/W7_Export.png) |
| W7_ExportReady | Export, ready | 1440×1100 | [html](boards/W7_ExportReady.dc.html) | [png](screens/w7/W7_ExportReady.png) |
| W7_Delete | Delete account, what goes | 1440×1100 | [html](boards/W7_Delete.dc.html) | [png](screens/w7/W7_Delete.png) |
| W7_DeleteConfirm | Delete account, confirm | 1440×1100 | [html](boards/W7_DeleteConfirm.dc.html) | [png](screens/w7/W7_DeleteConfirm.png) |
| W7_Deleted | Account scheduled for deletion | 1440×1000 | [html](boards/W7_Deleted.dc.html) | [png](screens/w7/W7_Deleted.png) |

_Safety and Plan. Safety is reachable from You and from any Guru reply. On web, quick exit is a key (Esc twice) that swaps to a neutral page, for people whose partner may look at their screen. Plus is a light placeholder: free now, paid extras later._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| W7_Safety | Safety | 1440×1100 | [html](boards/W7_Safety.dc.html) | [png](screens/w7/W7_Safety.png) |
| W7_Plus | Plus (coming soon) | 1440×1100 | [html](boards/W7_Plus.dc.html) | [png](screens/w7/W7_Plus.png) |

## W8 · Web: System states, updates and search


_App-wide states on web keep the top bar, so people can always get to Today or their journal. Every error says what happened, that data is safe, and one thing to do. No blame, codes only in small print._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| W8_NoNet | No internet | 1440×1000 | [html](boards/W8_NoNet.dc.html) | [png](screens/w8/W8_NoNet.png) |
| W8_Slow | Taking longer | 1440×1000 | [html](boards/W8_Slow.dc.html) | [png](screens/w8/W8_Slow.png) |
| W8_Error | Something went wrong | 1440×1000 | [html](boards/W8_Error.dc.html) | [png](screens/w8/W8_Error.png) |
| W8_NotFound | Page not found | 1440×1000 | [html](boards/W8_NotFound.dc.html) | [png](screens/w8/W8_NotFound.png) |
| W8_Maintenance | Maintenance | 1440×1000 | [html](boards/W8_Maintenance.dc.html) | [png](screens/w8/W8_Maintenance.png) |
| W8_Session | Signed out | 1440×1000 | [html](boards/W8_Session.dc.html) | [png](screens/w8/W8_Session.png) |
| W8_MicDenied | Microphone blocked | 1440×1000 | [html](boards/W8_MicDenied.dc.html) | [png](screens/w8/W8_MicDenied.png) |
| W8_Toasts | Toasts and banners | 1440×1000 | [html](boards/W8_Toasts.dc.html) | [png](screens/w8/W8_Toasts.png) |

_Updates open as a panel under the bell, not a new page. ⌘K searches journal, match and tools, and can hand any question to Guru. Browser notifications are asked for only after the first orbit, never on arrival._

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| W8_Inbox | Updates | 1440×1360 | [html](boards/W8_Inbox.dc.html) | [png](screens/w8/W8_Inbox.png) |
| W8_InboxEmpty | Updates, empty | 1440×1360 | [html](boards/W8_InboxEmpty.dc.html) | [png](screens/w8/W8_InboxEmpty.png) |
| W8_Command | Search and commands (⌘K) | 1440×1360 | [html](boards/W8_Command.dc.html) | [png](screens/w8/W8_Command.png) |
| W8_CommandResults | Search results | 1440×1360 | [html](boards/W8_CommandResults.dc.html) | [png](screens/w8/W8_CommandResults.png) |
| W8_CommandNone | Search, no results | 1440×1360 | [html](boards/W8_CommandNone.dc.html) | [png](screens/w8/W8_CommandNone.png) |
| W8_Shortcuts | Keyboard shortcuts | 1440×1360 | [html](boards/W8_Shortcuts.dc.html) | [png](screens/w8/W8_Shortcuts.png) |
| W8_BrowserNotice | Browser notification | 1440×1360 | [html](boards/W8_BrowserNotice.dc.html) | [png](screens/w8/W8_BrowserNotice.png) |
| W8_NotifyAsk | Ask for notifications | 1440×1360 | [html](boards/W8_NotifyAsk.dc.html) | [png](screens/w8/W8_NotifyAsk.png) |

## Web landing v2

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| Landing_v2 | Landing v2 · Day | 1440×9300 | [html](boards/Landing_v2.dc.html) | [png](screens/landing2/Landing_v2.png) |

## Web landing v2 · Motion

_Landing page motion: what moves, when, and why_

| Board | What it shows | Size | Source | Screenshot |
|---|---|---|---|---|
| Motion_1_Hero | 1 · Hero entrance | 1440×2240 | [html](boards/Motion_1_Hero.dc.html) | [png](screens/motion/Motion_1_Hero.png) |
| Motion_2_Scroll | 2 · Scroll rhythm | 1440×1240 | [html](boards/Motion_2_Scroll.dc.html) | [png](screens/motion/Motion_2_Scroll.png) |
| Motion_3_Taps | 3 · Taps and toggles | 1440×1240 | [html](boards/Motion_3_Taps.dc.html) | [png](screens/motion/Motion_3_Taps.png) |
| Motion_4_Guru | 4 · Guru answer | 1440×1300 | [html](boards/Motion_4_Guru.dc.html) | [png](screens/motion/Motion_4_Guru.png) |
| Motion_5_Ambient | 5 · Ambient loops | 1440×1240 | [html](boards/Motion_5_Ambient.dc.html) | [png](screens/motion/Motion_5_Ambient.png) |
| Motion_6_Touch | 6 · Touch and tokens | 1440×1180 | [html](boards/Motion_6_Touch.dc.html) | [png](screens/motion/Motion_6_Touch.png) |

