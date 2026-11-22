# Web Terminal Tasks

**Mac New window strip candidate (2026-11-10):** The + follows the last tab when space permits and remains next to All windows during overflow. It invokes the existing Workspace tools action; both entries share disabled and busy state, and an unconfirmed creation asks for a window check before retrying. The requested tooltip names Ctrl+Alt+Shift+T, but the preserved shortcut focuses Workspace tools rather than creating a window directly. This candidate is not deployed.

The root Node suite passed 54 tests; the inline build passed with Browserslist and Node deprecation warnings. The built-page Chromium/ttyd/tmux fixture passed the nine-width light/dark geometry matrix with 1, 3 and 30 tabs, including hit-testing and contrast, and verified single-click creation/selection plus one creation for a double-click while busy. Twelve captures at 1919×883, 1039×768 and 390×844, both themes and 1/30 tabs, were visually inspected under `/private/tmp/omp-shots/final5/`. Physical touch, Safari/VoiceOver, live deployment and owner acceptance remain unverified.

**Mac header overlap follow-up (2026-11-10):** Window status now occupies a shrinkable, ellipsized live region in the toolbar instead of a fixed overlay. Workspace tools opens below the header and tab strip; New window is hidden when the control endpoint is absent and remains available in Workspace tools when present. The toolbar keyboard shortcut focuses the disclosure when appropriate. This candidate is not deployed.

The root Node suite passed 54 tests and the inline build passed with existing Browserslist and Node deprecation warnings. The built-page Chromium/ttyd/tmux fixture passed the nine-width, light/dark geometry matrix with control present and absent, long status, and enabled/disabled New window, including the open tools panel. Injecting the old fixed CSS produced the expected intersection and hit-test failures. The 72 built-page captures, including enabled/disabled disclosure states, were visually reviewed under `/private/tmp/omp-shots/final4/`. Physical touch, Safari/VoiceOver, live deployment and owner acceptance remain unverified.

**Mac header polish candidate (2026-11-10):** The desktop chrome combines the title and four status indicators in one 48px row; below 900px the indicators use a two-row grid. New window remains in Workspace tools. An initial 404, 405 or successful non-JSON window-list response is treated as an absent control service, with native tmux status retained and an explanation in Details. A failure after a reachable list still warns and requests native-status restoration. This candidate is not deployed.

The root Node suite passed 54 tests and the inline build passed with existing Browserslist and Node deprecation warnings. The built-client Chromium/ttyd/tmux fixture passed with 30 windows, including absent-control terminal input, later control failure, tab lifecycle, disconnect/reconnect, coarse-pointer target sizes, and light/dark viewport and terminal-row fit checks. It verified text-token contrast of at least 4.5:1 against the relevant panel/control colors. Sixteen built-page captures at 1919×883, 1280×720, 768×1024 and 390×844, with controls present and absent in both themes, were inspected under `/private/tmp/omp-shots/final3/`. Physical touch, Safari/VoiceOver, live deployment and owner acceptance remain unverified.

**Linux and Mac UI redesign candidate (2026-11-10):** The Linux UI serves the
shared status assets through explicit routes and reports connection, session,
input and sharing separately. Its compact session strip preserves the sidebar
and existing tmux lifecycle; the Mac chrome follows the system theme and keeps
the reconnect window-check reminder in Details. This is not a deployment.
The Linux UI process must be restarted under separate authorization for the
new asset routes; static replacement alone is insufficient. See
[live-port guidance](docs/ui-redesign-live-port.md).

Isolated verification on macOS: the root Node suite passed 54 tests; the Mac
inline build passed with existing Browserslist and Node deprecation warnings;
the Linux unit files passed individually except the five known-bad baseline
files intentionally excluded. The focused static-asset HTTP test passed.
Window-tabs, touch-scroll and Linux mobile-keyboard browser fixtures passed
separately with disposable tmux/ttyd; Linux used a temporary macOS ttyd-path
adapter, and keyboard viewport events were synthetic. The light/dark status
palette measured at least 6.89:1 against its panel background. Physical touch,
physical soft keyboards, Safari/VoiceOver, production Access and live
deployment remain unverified.

Chromium screenshots of the real candidate pages cover four widths and both
themes: 56 Linux state captures plus six scrolled status captures, and 24 Mac
connection captures under `/private/tmp/omp-shots/final/`. Linux used simulated
collaboration and authentication responses, a simulated iframe disconnect,
and a real Retry with the replacement socket held; Mac reconnect/offline used
an actual disposable ttyd stop. Ten Linux fixture sessions scrolled at 390 and
768 pixels with 42px tabs and no page overflow. Simulated explicit input true,
false and missing values displayed enabled, disabled and Not reported.

**Redesign deployed to the Tart VM and the Mac page (2026-11-10):** Commit 6a31a7b (visible New window `+` in the tab strip, single-row header, in-flow window status) was installed (1) in the Tart VM `agent-sandbox` by a guest install that runs ttyd, the control/upload service and cloudflared as guest LaunchAgents on private Unix sockets (the served page hash matched the build; the persistent tmux session `workspace` and the guest tunnel process were untouched), and (2) on the Mac page by replacing only the custom blocks after the live bundle (backup retained; ttyd, upload and pane PIDs unchanged). Unauthenticated page, token and upload requests redirect to Access on both hostnames. Browser fixture evidence: one click on `+` creates exactly one tmux window, and image upload returns 201 in the VM stack. Not verified: a full VM restart bringing all guest agents back, touch devices, Safari, VoiceOver. The `Ctrl+Alt+Shift+T` shortcut only focuses Workspace tools; it does not create a window (the button tooltip no longer says so).

**Mac UI redesign deployed (2026-11-10):** With owner authorization, the redesigned Mac client chrome (shared tokens, four-indicator status line, 40-50px chrome, no UI text below 12px, two-row status at narrow widths) was ported surgically: the live release HTML differed from a clean rebuild only in webpack module ids, so the live terminal bundle was kept and only the custom toolbar/tab/upload blocks after it were replaced with the new build's blocks. The previous file is retained byte-exact under `deployment-backups/ui-redesign-20261110/`. The page was replaced atomically; the served hash matched the candidate, ttyd and upload service PIDs and all tmux pane PIDs were unchanged, no service or tunnel was restarted, and unauthenticated requests to the page, upload route and token route still redirected to Access. The candidate was exercised by the isolated real-browser tabs fixture (30 windows, seven viewports, disconnect/reconnect, PID retention) before replacement; the live page itself was not opened in an authenticated browser. Physical touch, Safari, VoiceOver and an authenticated live check remain unverified. Existing browser pages need a refresh. The Linux `yapvmmcp` host was not reachable from this machine and was not deployed; its UI process must be restarted to serve the new `tokens.css` and `status-model.js` routes. Rollback: copy the retained backup over the release `index.html` atomically.

**Native Windows owner acceptance (2026-11-06):** The owner confirmed the public terminal works and supplied a Chrome screenshot showing a connected terminal running a CLI. Basic authenticated browser, WebSocket and interactive input/output acceptance is now owner-confirmed. This supersedes the owner-login-pending statements below. Full browser hide/restore/reconnect, unauthorized identity denial, live revocation and actual at-logon behavior remain unverified. No existing terminal session or job was restarted for Git publication.

**Native Windows public route update (2026-11-06):** The owner added the DNS route. Public unauthenticated root, script, session API and actual WebSocket upgrade requests all returned 302 to the configured Access team domain. The new and both existing connectors each reported four ready connections. The dedicated at-logon task is registered for the owner with limited interactive logon, no runtime limit and duplicate-run rejection; it was not started separately because the current launcher is running. Actual owner browser sign-in/terminal use, at-logon behavior, unauthorized identity denial and live revocation remain unverified. No reboot or logout was performed. This supersedes the DNS-pending state below.

**Native Windows connector update (2026-11-06):** After the owner manually configured Access, confirmed the allowed email and supplied its AUD, a dedicated terminal tunnel was created. The existing account's Team domain public keys were reachable. Ingress validation and hostname route selection passed; the loopback terminal and dedicated connector are running with four ready connections. Root and session API requests without JWTs returned 403. Existing ERP and Inspector connector readiness remained 200 with four connections each. Public DNS is awaiting owner setup; authenticated browser, live policy read-back, expiry/revocation and startup-task acceptance remain incomplete. This supersedes the connector-pending state in the preparation entry below.

**Native Windows preparation (2026-11-06):** The owner selected native PowerShell for a new Windows-hosted terminal. The isolated `windows/` adapter uses ConPTY, per-shell worker processes, headless screen restoration and origin-side Access JWT validation. Native HTTP/WS integration verified shell creation, resize, reconnect with the same PowerShell PID, work continuing while disconnected, retained unsubmitted input, explicit shell termination and preservation of another shell. Both native test groups passed; dependency audit and JS/PowerShell syntax checks passed. The broader legacy/UI run returned 26 passed, 12 failed and 3 skipped on Windows, including unavailable Unix prerequisites and missing client TypeScript dependencies; it is not a passing full-suite result. Public DNS, Access application/policy, dedicated tunnel and startup task remain pending: existing certificate management requests for DNS and Access organization returned 403, while Chrome/Computer Use hosts were unavailable. No public terminal was exposed. See [Windows preparation and limits](windows/README.md).

Last reviewed: 2026-11-22. This file is the authoritative project backlog. Status and evidence are scoped to the implementation and environment stated. The repository includes a Linux source snapshot and a reconstructed Mac development candidate; neither is automatically deployed to the separately maintained live systems. See [architecture](docs/architecture.md), [Linux evidence](docs/linux-implementation.md), and [Mac evidence](docs/source-inventory.md) for boundaries and [operations](docs/operations.md) for session-preservation requirements.

**Mac deployment (2026-11-04):** The reviewed client and runtime were installed after owner authorization. A local HTTP check matched the built page, the local upload capture control returned its expected empty target, and all four workspace pane processes recorded before the final terminal restart remained present. An existing signed-in browser profile reached the upload route with its expected GET rejection. Direct automated public requests received Cloudflare HTTP 403 with error 1010; this does not establish an Access identity decision. Full authenticated terminal, WebSocket, upload, mobile-device, and original Codex-pane acceptance were not tested. Linux was not deployed. Old browser pages should be refreshed to load the new client, then the active window checked before typing.

**Windows clipboard patch (2026-11-04):** With owner authorization, a single keyboard-handler change was applied to the current Mac release HTML. The deployed file was derived from the exact served artifact because rebuilding the baseline did not reproduce its hash; the original release HTML is retained beside it as `index.html.before-windows-clipboard-2a3dae191472`. The private ttyd endpoint served the patched hash after atomic replacement without a service restart; the terminal service PID, two connected client PIDs, and recorded pane PIDs remained unchanged. An unauthenticated page request returned HTTP 302. Isolated Chrome with a simulated Windows platform exercised Ctrl+V, synthetic text and image paste events, selected-text copy, and Ctrl+C without a selection; upload fixture tests passed. A Windows device, actual browser clipboard, successful live image upload, authenticated live terminal and Codex image attachment remain unverified. Existing pages must be refreshed to load the patch; check the selected window afterward.

**Mac upload target repair (2026-11-04):** The upload launch wrapper set the dedicated tmux server but the service's launchd PATH did not include Homebrew, so target capture returned no target even for a valid attached view. A local probe reproduced the failure with the restricted PATH and succeeded using the absolute tmux path. The wrapper now sets `TMUX_BIN` to the installed executable; its prior version was retained, and the upload service was gracefully restarted. The live private capture endpoint then identified the current target; terminal and tunnel services were not restarted. Existing upload receipts were lost on that restart, but saved image files remain. Native Windows paste, an actual live upload and successful Codex image attachment still need user verification. In an isolated network-denied Codex CLI 0.166.0 session, synthetic clipboard events copied and pasted text into the prompt without submitting it; this does not establish the cause of the reported Windows Chrome behavior.

**tmux clipboard bridge (2026-11-04):** An isolated tmux mouse-selection test showed that tmux emitted OSC 52 while the Mac xterm client ignored it. The client now handles bounded text copies only following a recent trusted drag in a focused page, with a short-lived Ctrl+C fallback; unsolicited writes and clipboard reads are ignored. Chrome tests exercised the actual generated deployment candidate with an isolated tmux and a mocked clipboard, including copy fallback and an unselected Ctrl+C interrupt. An isolated network-denied Codex CLI 0.166.0 fixture showed that ordinary drags were captured by Codex and did not produce an xterm selection or OSC 52; simulated Windows Shift+drag selected text, and synthetic copy/paste events placed it in the Codex draft without submitting. The matching limited HTML patch was installed atomically without service restart, and the local ttyd response matched it; the previous HTML is retained as `index.html.before-tmux-copy-d684d85fdbcc`. The unauthenticated page still returned HTTP 302. Physical Windows, actual system clipboard and authenticated live Codex behavior remain unverified.

Status values: **Open** = not completed; **In progress** = actively being worked on; **Verified** = acceptance evidence recorded; **Blocked** = a specific prerequisite is unavailable. Priority describes order, not permission to change a live system. Record evidence, date, environment, and remaining limits when changing a status. A historical fixture result does not verify an unrelated live session.

## P0 — Access and safety

### WT-001: Verify the complete access boundary

- **Status:** In progress
- **Scope:** Inventory the terminal HTTP, WebSocket, and upload routes, including Linux image and receipt operations, and their actual Cloudflare Access policy and audience. Current inspected configuration is not end-to-end proof.
- **Acceptance:** An approved identity succeeds; unauthenticated and unauthorized identities are denied for each route. Test expiry and revocation separately for new connections and existing WebSockets; record actual behavior and any gap without exposing credentials.
- **Mac evidence (2026-11-04):** The Cloudflare dashboard showed an Access application with an email-based Allow policy; its policy tester reported an approved active identity. Separately, unauthenticated HTTPS requests to the page, token, ordinary WebSocket URL, and upload GET and empty POST were redirected to Access. The ordinary WebSocket request did not attempt an Upgrade. A GET in an existing browser profile displayed the upload service's expected method-rejection body; that is not a successful upload or proof of the request's identity. Unauthorized authenticated identities, actual WebSocket Upgrade, token expiry and revocation remain untested. See [architecture](docs/architecture.md) for evidence boundaries; do not publish identities, domains or audience values.
- **Preparation (2026-11-04):** A [proposed isolated test plan](docs/isolated-access-validation.md) and a locally tested inert origin are available for review. They do not establish Access enforcement and have not been connected to cloud resources.
- **Local socket hardening (2026-11-04):** The Linux candidate refuses an unsafe runtime directory or an existing UI socket path rather than unlinking it. An isolated ARM64 Linux fixture verified that an existing listener remains reachable and that a graceful UI restart retains the fixture job. This does not verify Cloudflare Access or the separately maintained live service; recovery after an unclean shutdown requires owner inspection of the existing path.
- **Mac upload socket (2026-11-04):** The candidate also requires a private socket directory, refuses an existing path, and closes the listener on graceful shutdown. An isolated test preserved an existing listener and checked stop and restart; it did not modify or validate the running service or Cloudflare Access. An unclean stop can leave a path requiring owner inspection.
- **Legacy title isolation (2026-11-04):** A Mac deployment initially enabled target metadata globally, causing a previously open legacy browser page to display the prefix in its tab title after reconnecting. Global title settings were restored. The corrected attach script enables metadata only in sessions with a validated current-client view ID; an isolated concurrent legacy/current WebSocket test checked their separate output and title settings. An already displayed legacy title can remain until that page is refreshed.

## P1 — Foundation and core experience

### WT-002: Establish reviewable source and reproducible builds

- **Status:** Verified
- **Scope:** Inventory the separately maintained implementations and provenance; separate editable source from bundled or generated assets. Both a Linux snapshot and a reconstructed Mac development candidate are present.
- **Acceptance:** A clean checkout builds the reviewed artifact using documented dependencies and versions. An inventory and secret review exclude private configuration, credentials, uploads, logs, and terminal contents; compare the artifact in isolation before any deployment.
- **Linux evidence (2026-11-04):** The imported source is editable and ttyd supplies its embedded client at runtime. The pinned ARM64 Alpine fixture builds from the repository and passed `node --test` with a disposable tmux server and Unix sockets; see [Linux evidence](docs/linux-implementation.md). Its ttyd and tmux versions differ from those observed on the Ubuntu host, and registry availability is not guaranteed.
- **Mac evidence (2026-11-04):** The pinned unmodified upstream build matched the installed stock ttyd page byte-for-byte. A clean installation and two candidate builds produced the same output hash on this Mac. An isolated Chrome/tmux fixture created a window and retained a running fixture job through page reload. Local runtime socket and macOS upload baseline tests passed. See [Mac source inventory](docs/source-inventory.md). Full live behavior parity, other platforms, and deployment remain unverified.

### WT-003: Diagnose Codex scrolling and expose scroll state

- **Status:** Verified in isolated candidates; original live pane unresolved
- **Scope:** Reproduce the recorded issue in a disposable equivalent session, determine mouse and alternate-screen behavior, and evaluate clear terminal/application scroll state and a return-to-latest control where supported. Preserve unknown state when it cannot be determined.
- **Acceptance:** Document a reproducible cause or explicitly retain the unknown; verify any fix in shell, tmux copy mode, mouse-aware TUI, and the relevant Codex state. Do not modify drafts or submit commands. The original running pane is not considered fixed based on a separate fixture.
- **Evidence (2026-11-04):** Isolated Mac and Linux fixtures reported tmux copy mode and returned to live without changing synthetic unsubmitted shell input. A browser wheel reached a disposable mouse-aware `less` session; Return to live did not send it input. A disposable Codex 0.166.0 session with networking disabled reproduced alternate-screen enabled and mouse capture disabled; a simulated wheel and Return to live left its synthetic unsubmitted draft intact. The indicator describes tmux only and keeps application scroll unknown. At a simulated 390-pixel viewport, the Mac toolbar requires horizontal scrolling to reach the control; mobile usability remains part of WT-008. The original pane's cause and transcript position remain unknown; the Mac candidate is deployed, while physical trackpad and mobile behavior remain unverified.
- **Evidence:** A 2026-11-04 Linux Chromium fixture exercised wheel scrollback, return to latest and `less --mouse`; it did not test the original Mac Codex pane, physical trackpad or mobile touch.

### WT-004: Make connection and recovery states clear

- **Status:** Verified
- **Scope:** Design connected, reconnecting, offline, and reauthentication states, with explicit recovery failure and manual retry. Distinguish browser connection state from task state and preserve input where supported.
- **Acceptance:** Disconnect and reconnect an isolated fixture to the same job; verify unsent input and history and ensure no duplicate submission or automatic Enter. Clearly disclose when recovery cannot be established.
- **Evidence (2026-11-04):** Isolated Mac and Linux Chrome/tmux fixtures exercised failed authentication, disconnection, retry, an existing job and an unsubmitted shell draft without automatic submission. The Mac fixture retained tmux history across reload; its new connection returned to the default window, and the original window was reached with the toolbar. The candidate explicitly tells users to check the Mac window after reconnecting; automatic restoration of the previous window is not implemented. The Mac token request timeout, bounded retries, paused input and Linux same-session retry were also tested. Neither candidate is deployed; physical devices and actual task health remain unverified.

### WT-005: Improve workspace navigation

- **Status:** Verified
- **Scope:** Evaluate named views, a clear active target, keyboard switching, focus, and explanatory feedback about closing a view versus ending a task. Preserve current session semantics.
- **Acceptance:** Navigate views by keyboard with visible focus and identifiable labels at narrow and desktop widths. Closing or switching a disposable view does not end an unrelated tmux job.
- **Evidence (2026-11-04):** In isolated Chrome/tmux fixtures, Mac toolbar navigation retained keyboard focus and showed the tmux-confirmed window and pane while a separate job continued. Linux tab buttons support arrow, Home and End navigation with visible focus; named views persist in browser-local storage, and hiding another view retained the active view and a separate fixture job. Desktop and 390×844 emulated viewports were checked. Physical devices, assistive technology and live deployment remain unverified.
- **Mac close candidate (2026-11-06):** Browser window tabs now include a × with a native confirmation modal bound to the captured stable window ID, view session ID and tmux server PID. Cancel/Escape preserve the target; the server checks membership and last-window protection in tmux's command queue. The native tmux status row remains as fallback. `corepack yarn inline` and the actual built-client/ttyd/attach/control-service browser fixture passed at 1280×800 and 390×844; closing an inactive fixture window preserved the other pane PID, and Chromium reported no page errors. Backend identity/race regression checks are in `tests/window-tabs.test.js`. Live deployment, physical devices and VoiceOver remain unverified.
- **Mac close deployment (2026-11-06):** Owner-authorized minimal patch added the browser window strip and modal to the exact served Mac HTML; the paired control backend was installed separately. Only the upload service was gracefully restarted, invalidating in-memory upload receipts while retaining saved files. The ttyd, tmux and tunnel services were not restarted. Signed-in Chrome at the public hostname verified the ×, Cancel preserving a dedicated test window, and End window removing only that test window. Final PID/start-identity checks preserved all nine original panes and tracked service processes; the disposable test window and its process were gone. Private HTTP matched the installed HTML hash; wrong-origin controls returned 403, invalid targets 409, and unauthenticated public access redirected to login. Backups and rollback manifests are retained privately on the host. Physical devices, VoiceOver, full job application health and authorization revocation remain unverified. Refresh existing pages to load the feature, then check the active window before typing.
- **Mac duplicate UI repair candidate (2026-11-06):** Browser-list opt-in now hides only the confirmed view's native tmux status row; reachable listing failures restore its saved native status, including lists above the 100-window limit. Workspace/global defaults and other views stay unchanged. The terminal viewport suppresses Chrome context menus only while mouse reporting owns a non-Shift, non-touch right-click; the terminal still receives its mouse report. The built-client browser fixture checks fallback/recovery, native menu escape paths, actual right-button delivery, modal behavior, desktop and 390px bounds, and preserved pane identity. Live deployment acceptance is recorded separately.
- **Mac duplicate UI repair deployment (2026-11-06):** The owner-authorized V2 patch replaced only the existing injected browser script and paired control backend; CSS and the compiled terminal bundle were retained. Only the upload service was gracefully restarted. Signed-in Chrome showed one browser tab strip, and a right-click on the disposable test window displayed the tmux menu. The confirmed test view had native status off while the other existing view and workspace/global status remained on. The disposable window was removed; all nine original pane PID/start identities and tracked services remained unchanged. Private HTTP matched the installed hash, wrong-origin controls returned 403 and invalid targets 409. Host-private backups include exact prior files and session-local status/marker baselines for rollback. Shift-right-click escape behavior has isolated event-test evidence only; the actual native browser menu, physical devices, VoiceOver and individual application job health were not verified. Existing pages require refresh.
- **IDE-style tabs deployment (2026-11-06):** Implemented the owner reference and [acceptance contract](docs/mac-tabs-redesign-spec.md): 38px tabs with inline hide, explicit End confirmation, local display names/pins/order, drag/drop and accessible move actions, searchable hidden/visible window switcher, process basenames, compact Workspace tools, reserved native shortcuts and Ctrl+Alt alternatives. Build and 37 general tests passed. The actual ttyd/tmux browser fixture passed with 30 windows at seven viewport sizes (including 640×400 equivalent 200% layout and 390×450), internal switcher scrolling, Tools and terminal-grid checks, aliases/order persistence, running sleep and unsent-draft preservation, stale-target/end checks, storage failures, original-page automatic reconnect and deterministic async races. Final CSS-only status collision checks passed at 1440 and 390px. The minimal exact-current HTML/script/style port and paired backend were deployed with private backups; only upload control restarted, invalidating its in-memory receipts while retaining saved images. All nine original pane identities and twelve tracked service/client processes remained unchanged. Signed-in live Chrome verified hide preserves its test process, search/restore, local rename without tmux rename, pin/alias reload persistence, End cancellation and explicit deletion of only the disposable test window. Original ttyd/tmux/tunnel services were not restarted. Physical touch, VoiceOver, native OS reserved shortcuts and actual browser 200% zoom remain untested; viewport emulation is not hardware proof. No commit or push was performed.

### WT-006: Bind upload completion to the intended view

- **Status:** Verified
- **Scope:** First reproduce the hypothesis that changing views during an upload may change the insertion target. If confirmed, retain the original target and provide an explicit copy or retry path when it is unavailable.
- **Acceptance:** Tests for view switching, disconnect, and target loss never silently insert into a different view; a saved path remains available and no Enter is sent. A path alone is not evidence of an accepted CLI attachment.
- **Baseline evidence (2026-11-04):** In a disposable Mac ttyd/tmux and Chrome fixture, a delayed simulated upload began in one pane; after switching to a new window, completing it inserted the path into the new pane. No Enter was sent. The result confirms that browser focus and connection readiness do not identify the original tmux target.
- **Candidate evidence (2026-11-04):** Isolated Chrome, ttyd and tmux tests exercised switching, pane loss, disconnect, and recovery after an interrupted upload response. The first candidate queried the current pane over HTTP and failed a simulated input-delay race. The revised candidate snapshots the last tmux-confirmed pane seen by the browser, validates its membership server-side and requires explicit insertion. With the HTTP capture held until after a window switch, insertion still reached the captured pane and did not send Enter. A switch not yet reflected by tmux is not a confirmed target; the interface asks the user to check the window and pane. Receipts expire after ten minutes or a service restart, and the page loses its reference on reload. Native picker, clipboard and drag/drop device workflows and live deployment remain unverified.
- **Clipboard convenience candidate (2026-11-04):** At the user's request, clipboard images automatically send the saved path to the captured pane if focus, connection, target and user input remain unchanged through upload. Before an automatic paste, tmux's own command queue checks that the captured pane is still current and not in copy mode; the paste always targets the captured pane. A change before insertion restores the manual path; uncertain insert results are not retried. An insert already sent may still reach the captured pane after later activity. In an isolated real Chrome, ttyd, tmux, upload service and network-denied Codex 0.166.0 fixture, a synthetic image paste yielded `[Image #2]` in an existing draft without submitting it. A delayed upload with intervening input retained the path and required manual insertion. Tests also covered a view switch not yet reflected in the browser, copy mode, disconnect and insertion failure. Physical Windows clipboard, actual live Codex acceptance and concurrent activity in another client remain unverified.
- **Mac clipboard convenience deployment (2026-11-04):** The upload service was gracefully restarted on a separate release containing the current-pane check; the earlier wrapper is retained as `upload-server.js.before-image-auto-37fe89851940`. The old `insert` action remains available for existing clients, and the new action rejected an invalid ticket. The live capture endpoint identified an attached view. The updated upload script was substituted into the exact live HTML and atomically installed; the previous HTML is retained as `index.html.before-image-auto-03be30a7fc23`. The local ttyd response matched the installed artifact; the terminal service and attached clients were not restarted, and an unauthenticated page request returned HTTP 302. A fixture using the exact HTML and new service displayed `[Image #2]` in a Codex draft after a synthetic image paste without submitting. Existing upload receipts were lost during the upload-service restart; saved files remain. A physical Windows clipboard and authenticated live Codex still require user verification.
- **Linux evidence (2026-11-04):** A concurrent upstream change added image transfer. In an isolated Chrome and ARM64 tmux fixture, its original code inserted into a different pane when the pane changed within one iframe. The revised candidate binds the last confirmed pane and requires explicit insertion; browser and integration checks covered pane switching and loss, an interrupted response with path recovery, and a disconnected view without an insert. Multiple result rows retain their paths while the page remains open. Receipt and device limitations are the same as for the Mac candidate; the change is not deployed.

### WT-007: Verify upload resource limits under interruption

- **Status:** Verified
- **Scope:** Verify and correct the upload-work limit across client disconnect, interrupted request bodies, rejected oversized streams, and image-inspection timeout.
- **Acceptance:** Disposable interruption and timeout tests establish whether actual processing stays within the selected limit. Malformed and oversized images fail without uncontrolled work or unintended file changes.
- **Evidence (2026-11-04):** An isolated HTTP regression first reproduced a fifth inspection starting after a client disconnected while four inspections were still active. The candidate now retains the slot until asynchronous work ends. Tests cover disconnect during inspection, abort while receiving, repeated oversized chunked uploads, an actual subprocess timeout using a controlled test inspector, file cleanup, and subsequent capacity recovery. The macOS fixture also checks malformed images and declared and streamed size limits. The Mac change was deployed after these isolated checks; live interruption behavior was not retested.
- **Graceful shutdown:** With a controlled inspector holding an upload, a disposable service waited for that upload to complete after SIGTERM, returned success, and removed its socket before exiting. An abrupt kill or a live-service restart was not tested.

## P2 — Usability and operational maturity

### WT-008: Add mobile terminal input controls

- **Status:** In progress
- **Touch scrolling repair (2026-11-05):** Shared single-finger drag handling now routes mouse-aware terminals through xterm wheel reports and normal buffers through local scrollback. Linux Chromium touch emulation reproduced the unpatched bug and passed both directions, `less --mouse`, draft and pane preservation with the Linux embedded client and built Mac client. Regression suites passed 18 Linux tests and 29 general tests (one macOS-only test skipped); the pinned Mac client build succeeded. The malformed three-argument tmux wheel condition was corrected. With owner authorization, the shared adapter was appended to the existing Linux clipboard bridge without restarting services: its local HTTP response matched the installed bytes, three service PIDs and four pane PIDs stayed unchanged, and public unauthenticated access still returned HTTP 302. The exact live bridge also passed the isolated touch fixture. The current Linux UI is a separately maintained older port; the rest of the candidate was not deployed. Mac deployment is pending access to its host; physical mobile and native macOS acceptance remain unverified.
- **Scope:** Design a collapsible input bar for Esc, Ctrl, Tab, and directional keys, with clear modifier state and space for the input line.
- **Acceptance:** On documented physical devices, touch controls work without accidental submission; with the soft keyboard open and closed, the terminal grid and PTY dimensions agree and the current input remains visible.
- **Candidate evidence (2026-11-04):** A shared, collapsed-by-default key bar sends Esc, Tab and mode-aware arrows only to the connected active terminal. Ctrl requires a letter selection and a separate send; the selection clears after use, and Ctrl+J/M are excluded because they can submit. Isolated Chrome/tmux fixtures checked a synthetic unsubmitted draft, cursor movement, control-key selection, reconnect guards and a 390×844 emulated viewport. With the bar open, xterm dimensions matched tmux client dimensions, with one row used by the tmux status line. Real touch, soft-keyboard visibility and dimensions, and physical devices remain unverified; deployment and physical-device acceptance are tracked separately.
- **Combined candidate:** The key bar and WT-009 font adjustment were exercised together in isolated Mac and Linux Chrome fixtures at 390×844; terminal and tmux client grids agreed after resizing, and an explicit Ctrl+A left the synthetic draft unsubmitted. Physical-device acceptance is still outstanding.
- **Emulated touch:** In a separate Mac candidate fixture, Chromium mobile emulation dispatched touch events to the key bar; Left, Esc, Tab and Ctrl+A sent the expected bytes, retained an unsent synthetic draft, and left xterm and tmux client dimensions at 43×37. A separate isolated Linux ARM64 candidate fixture exercised the same emulated touch sequence across the parent toolbar and terminal iframe; the unsent synthetic draft remained and xterm and tmux client dimensions matched at 43×34. These checks do not validate a physical touchscreen or soft keyboard.

### WT-009: Improve keyboard and accessibility support

- **Status:** Verified in isolated candidates
- **Scope:** Provide keyboard-operable controls, visible focus, accessible names, connection announcements, and adjustable text and contrast. Treat screen-reader support for the terminal itself as a separate verification concern.
- **Acceptance:** Switching views and reconnecting work without a mouse; tested assistive technology identifies controls and relevant state changes. Record tested devices and untested limitations.
- **Candidate evidence (2026-11-04):** The existing navigation and reconnect controls have keyboard and focus checks under WT-004/005. In isolated Mac and Linux Chromium fixtures, a display panel adjusted terminal text size and minimum text contrast without submitting synthetic shell input; the terminal and tmux client dimensions agreed afterward. A new Linux view received the same page-local settings. The browser accessibility tree exposed control names, expanded and pressed state, and a polite status. Font adjustment also worked with the WT-008 key bar open.
- **Assistive technology evidence (2026-11-04):** In an isolated Debian 12.15 virtual display using Orca 43.1 and Chromium 156, Orca's debug output recorded the terminal shortcut hint, control names, selected and expanded states, contrast change, disconnection, Retry, and reconnection. Keyboard-only navigation switched views and retried after a disposable UI restart; the same fixture job and an unsubmitted synthetic draft remained. The environment had no verified audio output, and no physical device, VoiceOver, full terminal-output accessibility, or live deployment was tested. The Linux frame now uses a generic title because the previous title could be spoken with internal tmux metadata and the launch command.
- **Failed test retained:** An initial `Alt+Shift+T` shortcut conflicted with Orca table navigation; a subsequent test Return submitted a nonexistent synthetic command inside the disposable container. The revised `Control+Alt+Shift+T` shortcut returned focus to the toolbar and preserved a fresh synthetic draft in repeat tests. No user session was touched.

### WT-010: Provide a privacy-preserving status view

- **Status:** Verified in isolated candidates
- **Scope:** Show current view, connection state, and useful recovery information without claiming task health from process liveness.
- **Acceptance:** End-to-end status, component liveness, and unknown states are distinct; no tokens, commands, terminal contents, or personal filenames are exposed.
- **Evidence (2026-11-04):** Isolated Mac and Linux Chromium fixtures displayed the current view, connection and recovery guidance. The details panel separately marks end-to-end input/output, individual components and Access authorization as not checked, and task state as unknown. Stopping each disposable terminal service changed its displayed connection state without asserting task health. A browser-local renamed view is represented by its ordinal rather than its name. Keyboard opening and desktop and 390×844 emulated layouts were checked; the Mac candidate is deployed; physical-device and live assistive-technology checks remain outstanding.

### WT-011: Verify resize, lifecycle, and platform support

- **Status:** Verified (evidence matrix; untested cases remain unknown)
- **Scope:** Maintain an evidence-based matrix for browser/PTY dimensions, physical input, disconnect, sleep, logout, restart, and separately for Windows, WSL, and Xubuntu when available.
- **Acceptance:** Each tested case records environment, trigger, job outcome, and reconnect behavior; untested cases remain explicitly unknown. No survival through reboot or platform support is implied without evidence.
- **Display observation (2026-11-04):** In an isolated Linux Chromium emulation at 1280×800 and device scale factor 1, the terminal canvas appeared undersized in both the unmodified baseline and the connection-recovery candidate. A scale factor 2 emulation displayed normally. The cause and behavior on physical devices remain unverified; this does not establish a candidate regression.
- **Evidence (2026-11-04):** The [lifecycle matrix](docs/lifecycle-matrix.md) records isolated resize, browser reload and Linux UI restart results, including measured grid sizes, fixture job outcomes, reconnect limits and explicitly unknown platforms and lifecycle events. It does not claim physical device coverage or survival through host sleep, logout or reboot.

### WT-012: Assess dependency upgrades

- **Status:** In progress
- **Scope:** Compare installed and candidate dependency versions and their configuration and path-handling behavior against vendor documentation before an upgrade.
- **Acceptance:** Record versions and relevant compatibility differences; test route protection and reconnect in isolation and prepare a verified rollback before any authorized live upgrade.
- **Evidence (2026-11-04):** See the [dependency assessment](docs/dependency-assessment.md) for Cloudflare's security recommendation, dated vendor sources, offline ingress comparisons, and an isolated Node LTS build and test. Access enforcement and reconnect with the candidate connector and a verified rollback remain untested; no live upgrade has been made.
- **Preparation:** The [isolated test plan](docs/isolated-access-validation.md) describes a disposable connector and patched rollback comparison. Neither has yet been validated against an authenticated tunnel.

## P1 — AI Coding Workspace production readiness

Scope decided by the owner on 2026-11-22: single-owner use behind Cloudflare Access, no cost caps (accepted risk), Codex with full access (accepted risk), monitoring limited to logs and a health page. The [checklist](docs/production-readiness.md) lists every item. The workspace is deployed on the Linux host from `main`; these tasks harden it and do not change its behaviour unless stated. Work proceeds one task at a time, each committed before the next starts.

### WT-013: Verify owner authority on every workspace route

- **Status:** Open
- **Scope:** Apply the existing owner verifier (used by the Terminal panel) to the workspace chat, session, history, options and event-stream routes, behind a flag, failing closed when verification is unavailable.
- **Acceptance:** Requests without verified owner proof get 401 on every mutating and reading workspace route except health; the flag-off behaviour is unchanged; tests use a fixture verifier; the verifier works through the real Access ingress before the flag is enabled on the host.

### WT-014: Codex access modes

- **Status:** Open
- **Scope:** Replace the fixed read-only sandbox with an Access selector (read-only, workspace write, full access) limited by a server allowlist; full access only when the config allows it. Record that `codex exec` provides no approval events.
- **Acceptance:** Invalid modes return 400; the mode is passed to `exec` and `exec resume` (resume uses `-c sandbox_mode=...` because it rejects `-s`); live tests prove a write is blocked in read-only and succeeds in workspace write; full access is exercised in an isolated project only.

### WT-015: Health endpoint

- **Status:** Open
- **Scope:** Add a health route returning release identity, uptime, session and terminal counts, history size and recent error counters without paths, prompts or secrets.
- **Acceptance:** Returns 200 with the documented fields; contains no secrets (tested); usable from the host for checks.

### WT-016: Graceful shutdown

- **Status:** Open
- **Scope:** On SIGTERM stop agent processes with a bounded grace period, flush history, and document the effect on workspace terminals.
- **Acceptance:** A test shows children are stopped and the history file stays valid; the host restart procedure is updated.

### WT-017: Continuous integration

- **Status:** Open
- **Scope:** A workflow that runs the workspace test files and the UI build on push and pull request.
- **Acceptance:** The workflow file exists; the same commands pass locally; known-bad baseline files are excluded explicitly and listed.

### WT-018: Browser end-to-end test

- **Status:** Open
- **Scope:** A scripted Chromium test of start, send, approve, resume, model and effort selection, and the terminal panel layout, including a proxy that delays or buffers the event stream.
- **Acceptance:** The script runs against a disposable server with a fake CLI and passes; results and limits are recorded.

### WT-019: Baseline test triage on Linux

- **Status:** Open
- **Scope:** Run the five known-bad test files on the Linux host in an isolated copy to separate environment failures from real defects.
- **Acceptance:** Each file is classified with evidence; real defects get tasks; environment-only failures are documented.

### WT-020: Terminal panel layout

- **Status:** In progress (implemented 2026-11-22; browser measurement and deployment pending)
- **Scope:** Slim 44px collapsed rail, open width clamp(360px, 40vw, 720px), Wider toggle, iframe kept mounted, choice remembered.
- **Acceptance:** Measured column widths in a real browser, no horizontal scroll from 360px to 1920px, mobile drawer unchanged.
- **Evidence (2026-11-22):** At 1024px width the collapsed pane measured 122px and the open pane 256px.
- **Implementation (2026-11-22):** Committed on branch `codex/production-hardening-20261122`: 44px rail, open width `clamp(360px, 40vw, 720px)`, Wider toggle `clamp(480px, 65vw, 1100px)`, remembered choice. The UI test files pass (57 tests) and the build succeeds; widths, overflow and focus have not yet been measured in a browser and the build is not deployed.

### WT-021: Scripted release and backup

- **Status:** Open
- **Scope:** Host-side scripts to build a release directory from the live one plus the workspace files, switch the drop-in, verify and roll back; a backup script for config, history, MCP files and unit drop-ins.
- **Acceptance:** Dry-run output reviewed; a rehearsal on an isolated runtime passes; rollback restores the previous release.

### WT-022: Accessibility and cross-browser checks

- **Status:** Open
- **Scope:** Automated accessibility checks and Chromium plus other available engines; list owner device checks separately.
- **Acceptance:** Findings recorded and fixed or accepted; untested devices stay explicitly unknown.

### WT-023: MCP access

- **Status:** Blocked (owner action)
- **Scope:** Codex reaches `kb-mcp` through the dedicated `CODEX_HOME` (verified 2026-11-21). Claude `kb-mcp` needs an OAuth login on the host; `gcloud` runs with the host's cloud privileges.
- **Acceptance:** Claude lists `kb-mcp` as connected after the owner logs in; the `gcloud` privilege is documented.

### WT-024: Secrets, dependencies and documentation

- **Status:** Open
- **Scope:** Check log call sites, environment sanitisation and file modes; run a dependency audit; keep the runbook, usage guide and spec consistent.
- **Acceptance:** Findings and fixes recorded; no secrets in logs, config examples or fixtures.

### WT-025: Cost caps declined

- **Status:** Accepted risk (owner decision 2026-11-22)
- **Scope:** No per-session or daily budget. The session-count limit, idle reaping and the per-turn cost display remain.
- **Acceptance:** The decision and its consequence are recorded in the checklist.

## Working order

Complete WT-001's access evidence and use the isolated, reviewable foundation from WT-002. Reproduce WT-003, WT-006, and WT-007 with disposable fixtures before proposing behavioral changes. WT-004 and WT-005 can then be designed and tested against that foundation; prioritize P2 based on observed user needs. Live deployment and disruptive maintenance require their own authorization and rollback plan.
