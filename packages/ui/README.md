# @forgeron/ui

The React components of the Forgeron design system in the Trame style, and its tokens (generated from `assets/design-system/tokens.json`).

Every component, with live examples, its code and its props: `apps/ui-gallery` (`ui.forgeron.sh`, `bun run --cwd apps/ui-gallery dev`). The gallery's table of contents (`apps/ui-gallery/src/catalog.ts`) follows the Trame gallery, and its entries (`src/registry.ts`) list what each one imports.

## Use it

Import `@forgeron/ui/styles.css` once, then the components from `@forgeron/ui`. Components render on the client (server rendering is out of scope); `react` is a peer dependency. `@forgeron/ui/tokens.css` alone gives the tokens and the Forge Sans faces.

## Primitives

Most primitives come in two shapes: a props-driven root (`title`, `options`, `tabs`, `items`, `label`…) and, without that prop, the root of shadcn-style parts built on Base UI (`DialogContent`, `SelectItem`, `TabsTrigger`…).

| Group                    | Components                                                                                                                                                                                                                     |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Buttons                  | `Button`, `IconButton`, `Toggle`, `ToggleGroup`                                                                                                                                                                                |
| Text fields              | `Input`, `Textarea`, `Field`, `Label`, `InputGroup`, `SearchBox`                                                                                                                                                               |
| Choices                  | `Select`, `SelectMenu`, `Combobox`, `TagInput`, `Checkbox`, `RadioGroup`, `Switch`, `Slider`                                                                                                                                   |
| Views                    | `Tabs`, `Pills`, `Segmented`, `Accordion`, `Collapsible`, `Tree`, `Toolbar`, `Stepper`                                                                                                                                         |
| Labels and counters      | `Badge`, `EnvTag`, `Tag`, `Chip`, `Count`, `Led`, `Eyebrow`                                                                                                                                                                    |
| Record pickers           | `StatusPicker`, `PriorityPicker`, `SizePicker`, `QuarterPicker`, `CyclePicker`, `ProjectPicker`, `MilestonePicker`, `RatingPicker`, `RecordPicker`, `LabelPicker`, `PersonPicker`, `MoneyInput`; `Status` and `defineStatuses` |
| Dates                    | `Calendar`, `DatePicker`                                                                                                                                                                                                       |
| People                   | `Avatar`, `AvatarGroup`                                                                                                                                                                                                        |
| Shortcuts and tooltips   | `Kbd`, `KbdGroup`, `Tooltip`, `HoverCard`                                                                                                                                                                                      |
| Progress and loading     | `Progress`, `StepsBar`, `ProgressRing`, `PixelBar`, `Skeleton`, `SkeletonText`, `Shimmer`, `PixelLoader`                                                                                                                       |
| Messages                 | `Toaster` and `useToast`, `Banner`, `Alert`, `EmptyState`                                                                                                                                                                      |
| Navigation               | `Breadcrumb`, `Pagination`, `Menu`, `DropdownMenu`, `ActionMenu`, `ContextMenu`, `CommandPalette`, `Command`                                                                                                                   |
| Overlays                 | `Dialog`, `AlertDialog`, `Sheet`, `Popover`                                                                                                                                                                                    |
| Code                     | `CommandLine`, `CopyBlock`                                                                                                                                                                                                     |
| Files                    | `DropZone`, `FileInput`, `OtpInput` and `InputOTP`                                                                                                                                                                             |
| Data                     | `Table`, `Card`                                                                                                                                                                                                                |
| Identity and pixel marks | `Logo`, `Title`, `PixelText`, `Icon`, `Blueprint`, `Waveform`, the glyphs (`StatusGlyph`, `PriorityGlyph`…)                                                                                                                    |

## Blocks

The blocks are the assemblies of the Trame gallery (application shell, data table, kanban board, ticket record, settings, dashboard, assistant…). They are not components: each is a reference screen of the gallery built from the primitives, with its layout in `src/blocks/*.css` (loaded by `styles.css`).

## Hooks

The state the components share, for your screens and your own components (`src/hooks/`):

| Hook                   | Use                                                                                                     |
| ---------------------- | ------------------------------------------------------------------------------------------------------- |
| `useControllableState` | `value` / `defaultValue` / `onChange`: the pattern of every component, for your own                     |
| `useDisclosure`        | Open or closed, from a button or a key: `{ open, onOpen, onClose, toggle, props }`                      |
| `useShortcuts`         | Keys bound while shown (`f`, `shift+b`, `mod+k`), silent while typing; `formatShortcut` for `Kbd`       |
| `useActions`           | A screen's actions declared once: `menu` for ActionMenu / ContextMenu, `commands` for the palette, keys |

## Styles

`styles.css` loads, in order: the tokens (`tokens/tokens.css`), Trame's variables (`trame-vars.css`), the elevation scale (`elevation.css`), motion, then the styles of the primitives and of the blocks. `atoms.css` is exported alone for pages that use the classes without the components.

## Notes

Does not import the SDK. The parts that open over the page use Base UI for their behaviour; their look is ours. Brand: `docs/design-system.md`.
