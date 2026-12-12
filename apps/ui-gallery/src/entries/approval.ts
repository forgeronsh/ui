/* Blocks of the "approval" group: approval and signature, for any app that asks people to approve, sign or validate. */
import type { Atom, PropRow } from "../types";

const className: PropRow = { name: "className", type: "string", description: "Extra classes." };
const statusLabels: PropRow = {
  name: "statusLabels",
  type: "Partial<Record<ApprovalStatus, string>>",
  description: "Other words for waiting, current, approved, rejected, skipped.",
};

/** Gallery pages of the "approval" blocks, in order. */
export const entries: ReadonlyArray<Atom> = [
  {
    slug: "approval-chain",
    name: "Approval chain",
    summary:
      "An approval as steps: people one by one or all at once, status, due date, reminder, comments, audit.",
    imports: [
      "ApprovalChain",
      "ApprovalAudit",
      "resolveChain",
      "chainStatus",
      "chainProgress",
      "ApprovalChainHeader",
      "ApprovalChainSteps",
      "ApprovalChainStep",
      "ApprovalChainRail",
      "ApprovalChainBody",
      "ApprovalChainStepHead",
      "ApprovalChainTitle",
      "ApprovalChainStatus",
      "ApprovalChainMode",
      "ApprovalChainDue",
      "ApprovalChainControls",
      "ApprovalChainModes",
      "ApprovalChainPeople",
      "ApprovalChainAdd",
      "ApprovalChainComments",
      "ApprovalChainFoot",
      "ApprovalChainAudit",
      "ApprovalChainLive",
      "ApprovalAuditTitle",
      "ApprovalAuditList",
      "ApprovalAuditItem",
    ],
    props: [
      {
        name: "Parts",
        type: "ApprovalChainHeader, ApprovalChainSteps, ApprovalChainStep, ApprovalChainRail, ApprovalChainBody, ApprovalChainStepHead, ApprovalChainTitle, ApprovalChainStatus, ApprovalChainMode, ApprovalChainDue, ApprovalChainControls, ApprovalChainModes, ApprovalChainPeople, ApprovalChainAdd, ApprovalChainComments, ApprovalChainFoot, ApprovalChainAudit, ApprovalChainLive, ApprovalAuditTitle, ApprovalAuditList, ApprovalAuditItem",
        description:
          "With children, the block is a frame and these parts compose it; each takes className, ...rest, a data-slot and, on one element, asChild. Without children it builds them from its props.",
      },
      { name: "label", type: "string", description: "Names the chain: “Expense 214”." },
      {
        name: "value / defaultValue / onChange",
        type: "{ id, label?, mode?, participants, due?, comments? }[]",
        description:
          "The steps. mode: sequential (default) or parallel. A participant's status is found (resolveChain) unless given.",
      },
      {
        name: "editable",
        type: "boolean",
        default: "false",
        description:
          "Add, remove and reorder people (drag or Alt + arrows), switch a step's mode, add, move and remove steps.",
      },
      {
        name: "people",
        type: "{ id, name, role?, email? }[]",
        description: "Who can be added; those already in the chain are left out.",
      },
      {
        name: "today",
        type: "string",
        description: "YYYY-MM-DD: a step past its due date is marked late.",
      },
      {
        name: "onRemind",
        type: "(person, step) => void",
        description: "The Remind button on whoever is current.",
      },
      {
        name: "onComment",
        type: "(stepId, text) => void",
        description: "A box to comment under each step (⌘ Enter sends).",
      },
      {
        name: "events",
        type: "{ id, at, actor, action, detail?, tone? }[]",
        description:
          "The audit, under the chain (newest first). ApprovalAudit alone takes the same.",
      },
      {
        name: "stepName / stepActions / empty",
        type: "string; (step, i) => ReactNode; ReactNode",
        description: "Wording and extras.",
      },
      statusLabels,
      className,
    ],
  },
  {
    slug: "participant-list",
    name: "Participant list",
    summary: "People with role, status and order, reordered by drag or Alt + arrows.",
    imports: [
      "ParticipantList",
      "participantTone",
      "ParticipantListRows",
      "ParticipantListItem",
      "ParticipantListGrip",
      "ParticipantListOrder",
      "ParticipantListTone",
      "ParticipantListWho",
      "ParticipantListWhen",
      "ParticipantListBadge",
      "ParticipantListRemind",
      "ParticipantListActions",
      "ParticipantListRemove",
      "ParticipantListLive",
    ],
    props: [
      {
        name: "Parts",
        type: "ParticipantListRows, ParticipantListItem, ParticipantListGrip, ParticipantListOrder, ParticipantListTone, ParticipantListWho, ParticipantListWhen, ParticipantListBadge, ParticipantListRemind, ParticipantListActions, ParticipantListRemove, ParticipantListLive",
        description:
          "With children, the block is a frame and these parts compose it; each takes className, ...rest, a data-slot and, on one element, asChild. Without children it builds them from its props.",
      },
      { name: "label", type: "string", description: "Names the list: “Signers”." },
      {
        name: "value / defaultValue / onChange",
        type: "{ id, name, role?, email?, status?, at? }[]",
        description: "The people, in order.",
      },
      {
        name: "editable",
        type: "boolean",
        default: "false",
        description:
          "Reorder (drag, Alt + ↑ ↓, Alt + Home / End) and remove (Delete). reorderable and removable set them apart.",
      },
      {
        name: "ordered",
        type: "boolean",
        default: "true",
        description: "Written 1, 2, 3 before each name.",
      },
      {
        name: "colors",
        type: "boolean",
        default: "false",
        description: "A bar in the person's colour, as on the fields.",
      },
      {
        name: "onRemind",
        type: "(person) => void",
        description: "A remind button on whoever is current.",
      },
      {
        name: "actions",
        type: "(person, index) => ReactNode",
        description: "More at the end of a row.",
      },
      statusLabels,
      className,
    ],
  },
];
