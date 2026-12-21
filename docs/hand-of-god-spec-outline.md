# Hand of God — Specification Outline

**This is an outline for platform-team review, not the specification.**
The full Hand of God specification lives with the house platform team
and is in flight. This document structures what that spec must decide,
grounded in the shape stated by `skills/hand-of-god/SKILL.md` and the
pod law in `skills/ant-3sp-pod/SKILL.md`, so dependent skills can
reference the system honestly while the spec is written. Items marked
**DECISION** are open; the options listed are the ones the existing
skills imply, not new inventions.

## 1. Purpose

Hand of God is the unified-control layer for the whole house
ecosystem: one control hand per house agent — one for Muse, one for
Anthony ASI — able to work across web, mobile, tablet, desktop, and
pod surfaces as a single continuous workspace, riding the house
Tailscale mesh between machines.

The pattern is slide-through control: work moves from surface to
surface without re-login, re-pairing, or losing context — the way a
hand moves across a desk.

The spec must define, in its opening section:

- What a "hand" is as a runtime object (agent identity, session,
  surface bindings) — **DECISION:** process, service, or protocol
  profile; the skill states the shape, not the mechanism.
- What "continuous workspace" guarantees across surfaces: which
  context moves (open work, clipboard, session state) and which
  deliberately does not.
- The relationship between the two hands (Muse, Anthony ASI):
  independent, coordinated, or mutually supervising — **DECISION.**

## 2. Surfaces

Target surfaces from the skill: house web apps, the Dell and Lenovo
desktops, the house mobile and tablet seats, and the Ant 32 pod
fleet.

The spec must include a per-surface capability matrix. For each
surface class, state:

| Surface | Observe | Input routing | Session continuity | Pod supervision |
|---|---|---|---|---|
| Web apps | to specify | to specify | to specify | to specify |
| Dell desktop | to specify | to specify | to specify | to specify |
| Lenovo desktop | to specify | to specify | to specify | to specify |
| Mobile seat | to specify | to specify | to specify | to specify |
| Tablet seat | to specify | to specify | to specify | to specify |
| Pod fleet | to specify | n/a — pods execute validated tasks only | to specify | to specify |

**DECISION:** whether mobile and tablet seats are full control
surfaces or supervision-only surfaces. The skill lists them as
surfaces the hand works across; the reserved operations name pod
supervision "from any surface," which implies at least supervision
everywhere.

## 3. Mesh transport assumptions

- Transport is the house Tailscale mesh. No surface is exposed
  off-mesh. This is a hard boundary, not a default.
- Every surface joins the mesh as its own node with its own identity,
  following the pod pattern (the ANT_3SP pod joins as hostname
  `ant-3sp` and registers with the Anthony ASI gateway).
- Availability is uneven by seat: the pod skill records "Dell asleep
  = pod down, until the pod is seated on an always-on USB source."
  The spec must state how slide-through control behaves when a seat
  is asleep or offline — **DECISION:** queue, reroute to the other
  brain, or fail visibly. Silent failure is not an option; house
  pattern is that substitutions are reported, never silent.
- Constrained nodes: if a tailnet client does not fit a pod build,
  the ANT_3SP pattern falls back to a WireGuard client through a
  house gateway, reported with compile evidence. The spec must state
  whether fallback-transport nodes are full mesh members for control
  purposes — **DECISION.**
- Session continuity without re-login or re-pairing is the defining
  behavior. The spec must name the mechanism (mesh identity carrying
  the session, token handoff between surfaces, or gateway-brokered
  sessions) — **DECISION.** Whatever the mechanism, credentials never
  travel in the repo or by email (Section 5).

## 4. Task validation model

Pod law is standing house law and the control layer does not change
it: pods sense, bridge, and relay; the brains think; pods execute
only brain-validated tasks. A control hand reaching a pod does not
change that.

The spec must define:

- **Task classes.** Which actions a hand may route directly
  (read-only observation, status) and which require brain validation
  before execution (anything consequential on a pod or a desktop).
  **DECISION:** the class list and who may extend it.
- **Validation record.** What a validation looks like on the wire:
  who validated, what exactly was validated (task payload hash, in
  the spirit of the pod OTA pattern that validates hash + task with a
  brain before relaying), and how the executing surface proves it.
  **DECISION:** record format and retention.
- **Refusal behavior.** A pod or surface that receives an unvalidated
  consequential task refuses and reports. The spec states the refusal
  shape so benches can test it.
- **Brain availability.** When the validating brain's seat is asleep
  (Dell asleep = pod down), consequential tasks wait or reroute —
  **DECISION**, consistent with Section 3. They never execute
  unvalidated as a fallback.

## 5. Identity and credential handling

- Control is per-agent and attributable: every action rides one named
  agent's hand, and the mesh identity is that agent's own. There is
  no shared or anonymous hand.
- Credentials seat only in git-ignored device config on the machine
  that uses them, never in this repo and never by email. This is the
  standing rule across the pod skills and the team email system.
- **Body gates stay with the owner.** Biometric, payment, ID, and
  legal signature steps are never carried by a control hand. When
  slide-through work reaches a body gate, the hand stops and the
  owner performs the step on that surface. The spec must state how
  the hand presents the gate and resumes afterward — **DECISION:**
  resume automatically after owner completion, or require explicit
  owner hand-back.
- **DECISION:** hand revocation — how the owner disables one agent's
  hand (mesh identity removal, gateway refusal, or both), and how
  quickly revocation takes effect across surfaces.

## 6. Safety invariants

These hold in every version of the spec; a design that breaks one is
rejected, not patched around.

1. No surface is exposed off-mesh.
2. Every action is attributable to one named agent's hand.
3. Pods execute only brain-validated tasks; a control hand reaching a
   pod does not change pod law.
4. Body gates (biometric, payment, ID, legal signature) are never
   carried by a hand.
5. Credentials never enter the repo or email; device config only.
6. Substitutions and fallbacks are reported with evidence, never
   silent (transport fallback, brain rerouting, degraded surfaces).
7. Honest status: a surface or operation that is not yet implemented
   is labeled reserved, as the skill does today. A labeled stub
   beats a confident guess.
8. Own hardware, own bench: the system controls house surfaces the
   owner runs, nothing else.

**DECISION:** the audit trail — what each hand logs (actions,
validations, refusals, gate stops), where logs live, and who can read
them. Attribution (invariant 2) implies an audit record exists; its
shape is open.

**DECISION:** the kill switch — one owner action that stops all
hands, distinct from per-hand revocation in Section 5, and what
state surfaces are left in when it fires.

## 7. Reserved operations to specify

From the skill, reserved pending the spec:

- **Cross-surface session continuity** — work moves between surfaces
  without re-login, re-pairing, or context loss. Specify the session
  object, handoff triggers (explicit owner gesture, surface sleep,
  proximity), and conflict behavior when two surfaces hold the same
  work.
- **Unified pointer/keyboard routing between house desktops** —
  specify routing scope (Dell and Lenovo named), latency expectations,
  and the owner override that always wins over a hand.
- **Pod supervision from any surface** — specify the supervision
  surface (status, health cadence, validated task dispatch) reusing
  the pod control API pattern from the ANT_3SP skill (status, say,
  housekeeping endpoints the brains reach the pod by).

Each operation ships only when a reviewer can follow it on the named
surfaces and end in the state it promises, per the repo review
standard.

## 8. Open decisions

| # | Decision | Options the skills imply | Owning seat |
|---|---|---|---|
| 1 | Hand runtime shape | process, service, or protocol profile per agent | Platform team |
| 2 | Two-hand relationship | independent, coordinated, mutually supervising | Platform team |
| 3 | Mobile/tablet role | full control surface or supervision-only | Platform team |
| 4 | Session continuity mechanism | mesh identity, token handoff, gateway-brokered | Platform team |
| 5 | Asleep-seat behavior | queue, reroute to other brain, fail visibly | Platform team |
| 6 | Fallback-transport membership | full member or restricted node | Platform team |
| 7 | Task classes requiring validation | read-only direct vs consequential validated | Platform team + brains |
| 8 | Validation record format | payload hash + validator identity, retention TBD | Platform team |
| 9 | Body-gate resume | auto-resume vs explicit owner hand-back | Owner |
| 10 | Hand revocation path | mesh identity removal, gateway refusal, both | Owner + platform team |
| 11 | Audit trail shape | per-hand log, location and readers TBD | Platform team |
| 12 | Kill switch | scope and surface end-state | Owner |

## 9. Proposed review path

1. Platform team fills this outline into a draft spec, closing or
   explicitly deferring each Section 8 decision.
2. Discussion starts as a GitHub issue on this repo, per house
   convention for questions and proposals.
3. The spec lands as a PR against `main`; review follows the repo
   standard — accuracy against real hardware and seats, safety
   completeness, catalog fit.
4. On merge, `skills/hand-of-god/SKILL.md` un-reserves its Setup
   section: setup steps are written from the spec, and Supported
   operations moves each operation from reserved to specified only
   as it is implemented and bench-verified.
5. Dependent skills (pod skills, gateway clients) update their
   references from "spec in flight" to the merged spec sections.

Implementation remains house-original, built from a studied function
pattern; no third-party code or text is used.

## 10. Out of scope

- Controlling any surface the owner does not run.
- Carrying body-gate steps (biometric, payment, ID, legal
  signature) on the owner's behalf.
- Off-mesh access paths, public relays, or third-party control
  services.
- Pod autonomy: Hand of God supervises pods; it does not make pods
  originators of fleet actions. Pod law stands.
