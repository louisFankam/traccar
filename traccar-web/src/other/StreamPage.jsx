import { useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import { Typography, IconButton, TextField } from '@mui/material';
import { makeStyles } from 'tss-react/mui';
import { useSearchParams } from 'react-router-dom';
import { default as Hls, Events } from 'hls.js';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import StopIcon from '@mui/icons-material/Stop';
import { useTranslation } from '../common/components/LocalizationProvider';
import { useCatchCallback } from '../reactHelper';
import AppPage from '../ui/AppPage';
import Panel from '../ui/Panel';
import fetchOrThrow from '../common/util/fetchOrThrow';

const useStyles = makeStyles()((theme) => ({
  video: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 320,
    backgroundColor: theme.palette.alwaysDark.main,
    color: '#fff',
  },
  player: {
    display: 'block',
    width: '100%',
    maxHeight: '75vh',
  },
  channel: {
    width: 110,
  },
}));

const StreamPage = () => {
  const { classes } = useStyles();
  const t = useTranslation();

  const videoRef = useRef(null);

  const [channel, setChannel] = useState(1);
  const [activeChannel, setActiveChannel] = useState(null);
  const [error, setError] = useState(false);

  const [searchParams] = useSearchParams();
  const deviceId = searchParams.get('deviceId');
  const device = useSelector((state) => state.devices.items[deviceId]);

  const playing = activeChannel !== null;

  const sendCommand = useCatchCallback(
    async (type, attributes) => {
      await fetchOrThrow('api/commands/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ deviceId, type, attributes }),
      });
    },
    [deviceId],
  );

  useEffect(() => {
    if (activeChannel !== null) {
      sendCommand('videoStart', { index: activeChannel });
      const hls = new Hls();
      const url = `api/stream/${deviceId}/${activeChannel}/live.m3u8`;
      hls.loadSource(new URL(url, document.baseURI).href);
      hls.attachMedia(videoRef.current);
      hls.on(Events.MANIFEST_PARSED, () => videoRef.current.play());
      hls.on(Events.ERROR, (_, data) => {
        if (data.fatal) setError(true);
      });
      return () => {
        hls.destroy();
        sendCommand('videoStop', { index: activeChannel });
      };
    }
  }, [deviceId, activeChannel, sendCommand]);

  return (
    <AppPage
      title={device?.name || t('linkLiveVideo')}
      back
      width={960}
      actions={
        <>
          <TextField
            size="small"
            type="number"
            value={channel}
            onChange={(event) => setChannel(Number(event.target.value) || 1)}
            label={t('commandIndex')}
            disabled={playing}
            className={classes.channel}
          />
          <IconButton
            color={playing ? 'error' : 'primary'}
            onClick={() => {
              setError(false);
              setActiveChannel(playing ? null : channel);
            }}
          >
            {playing ? <StopIcon /> : <PlayArrowIcon />}
          </IconButton>
        </>
      }
    >
      <Panel>
        <div className={classes.video}>
          {error && <Typography>{t('errorConnection')}</Typography>}
          {playing && !error && (
            <video ref={videoRef} className={classes.player} autoPlay muted controls />
          )}
        </div>
      </Panel>
    </AppPage>
  );
};

export default StreamPage;
