// A record screen: the fields on one side, what happened on the other. Only the public API.
import {
  Badge,
  Button,
  DetailList,
  DetailListItem,
  DetailListTerm,
  DetailListValue,
  Grid,
  Inline,
  ListRow,
  ListRowMeta,
  ListRowTitle,
  Panel,
  PanelBody,
  Stack,
  Text,
} from "@forgeron/ui";

const FIELDS: Array<[string, string]> = [
  ["Customer", "Ateliers Morel"],
  ["Owner", "Hugo Bernard"],
  ["Amount", "12 400 EUR"],
  ["Closes", "Dec 18"],
];
const HISTORY: Array<[string, string]> = [
  ["Quote sent", "Dec 2"],
  ["Call with the buyer", "Dec 5"],
  ["Moved to negotiation", "Dec 9"],
];

export default function RecordScreen() {
  return (
    <Stack gap={4} style={{ width: 640 }}>
      <Inline justify="between" align="center">
        <Stack gap={1}>
          <Text scale="title-1" as="h2">
            Warehouse racking
          </Text>
          <Badge tone="warning" dot>
            Negotiation
          </Badge>
        </Stack>
        <Button variant="primary">Mark won</Button>
      </Inline>
      <Grid columns={2} gap={4}>
        <Panel>
          <PanelBody>
            <DetailList>
              {FIELDS.map(([term, value]) => (
                <DetailListItem key={term}>
                  <DetailListTerm>{term}</DetailListTerm>
                  <DetailListValue>{value}</DetailListValue>
                </DetailListItem>
              ))}
            </DetailList>
          </PanelBody>
        </Panel>
        <Panel>
          {HISTORY.map(([what, when]) => (
            <ListRow key={what}>
              <ListRowTitle>{what}</ListRowTitle>
              <ListRowMeta>{when}</ListRowMeta>
            </ListRow>
          ))}
        </Panel>
      </Grid>
    </Stack>
  );
}
