import { useState } from 'react';
import { useSelector } from 'react-redux';

import { Table, TableHead, TableRow, TableCell, TableBody } from '@mui/material';
import { useParams } from 'react-router-dom';
import { useAsyncTask } from '../reactHelper';
import fetchOrThrow from '../common/util/fetchOrThrow';
import AppPage from '../ui/AppPage';
import Panel from '../ui/Panel';

const NetworkPage = () => {
  const { positionId } = useParams();

  const [item, setItem] = useState({});

  useAsyncTask(
    async ({ signal }) => {
      if (positionId) {
        const response = await fetchOrThrow(`api/positions?id=${positionId}`, { signal });
        const positions = await response.json();
        if (positions.length > 0) {
          setItem(positions[0]);
        }
      }
    },
    [positionId],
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
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <Panel>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>MCC</TableCell>
                <TableCell>MNC</TableCell>
                <TableCell>LAC</TableCell>
                <TableCell>CID</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {(item.network?.cellTowers || []).map((cell) => (
                <TableRow key={cell.cellId}>
                  <TableCell>{cell.mobileCountryCode}</TableCell>
                  <TableCell>{cell.mobileNetworkCode}</TableCell>
                  <TableCell>{cell.locationAreaCode}</TableCell>
                  <TableCell>{cell.cellId}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Panel>
        <Panel>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>MAC</TableCell>
                <TableCell>RSSI</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {(item.network?.wifiAccessPoints || []).map((wifi) => (
                <TableRow key={wifi.macAddress}>
                  <TableCell>{wifi.macAddress}</TableCell>
                  <TableCell>{wifi.signalStrength}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Panel>
      </div>
    </AppPage>
  );
};

export default NetworkPage;
