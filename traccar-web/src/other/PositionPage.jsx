import { useState } from 'react';
import { useSelector } from 'react-redux';

import { Table, TableHead, TableRow, TableCell, TableBody } from '@mui/material';
import { makeStyles } from 'tss-react/mui';
import { useParams } from 'react-router-dom';
import { useAsyncTask } from '../reactHelper';
import { useTranslation } from '../common/components/LocalizationProvider';
import PositionValue from '../common/components/PositionValue';
import usePositionAttributes from '../common/attributes/usePositionAttributes';
import AppPage from '../ui/AppPage';
import Panel from '../ui/Panel';
import fetchOrThrow from '../common/util/fetchOrThrow';

const useStyles = makeStyles()(() => ({
  table: {
    tableLayout: 'fixed',
    '& th, & td': {
      overflowWrap: 'anywhere',
    },
  },
}));

const PositionPage = () => {
  const { classes } = useStyles();
  const t = useTranslation();

  const positionAttributes = usePositionAttributes(t);

  const { id } = useParams();

  const [item, setItem] = useState();

  useAsyncTask(
    async ({ signal }) => {
      if (id) {
        const response = await fetchOrThrow(`api/positions?id=${id}`, { signal });
        const positions = await response.json();
        if (positions.length > 0) {
          setItem(positions[0]);
        }
      }
    },
    [id],
  );

  const deviceName = useSelector((state) => {
    if (item) {
      const device = state.devices.items[item.deviceId];
      if (device) {
        return device.name;
      }
    }
    return null;
  });

  return (
    <AppPage title={deviceName || ''} back width={720}>
      <Panel>
        <Table className={classes.table}>
          <TableHead>
            <TableRow>
              <TableCell>{t('stateName')}</TableCell>
              <TableCell>{t('sharedName')}</TableCell>
              <TableCell>{t('stateValue')}</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {item &&
              Object.getOwnPropertyNames(item)
                .filter((it) => it !== 'attributes')
                .map((property) => (
                  <TableRow key={property}>
                    <TableCell>{property}</TableCell>
                    <TableCell>
                      <strong>{positionAttributes[property]?.name}</strong>
                    </TableCell>
                    <TableCell>
                      <PositionValue position={item} property={property} />
                    </TableCell>
                  </TableRow>
                ))}
            {item &&
              Object.getOwnPropertyNames(item.attributes).map((attribute) => (
                <TableRow key={attribute}>
                  <TableCell>{attribute}</TableCell>
                  <TableCell>
                    <strong>{positionAttributes[attribute]?.name}</strong>
                  </TableCell>
                  <TableCell>
                    <PositionValue position={item} attribute={attribute} />
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </Panel>
    </AppPage>
  );
};

export default PositionPage;
