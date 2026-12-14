import process from 'node:process';
import { WebSocketServer, WebSocket } from 'ws';
import { createFleet } from './fleet.js';
import { eventTypes, geofences, report, sampleEvent } from './reports.js';

export const demoServer = (server) => {
  const fleet = createFleet();
  const sockets = new WebSocketServer({ noServer: true });
  const settings = {
    id: 1,
    readonly: !process.env.DEMO_ADMIN,
    registration: true,
    emailEnabled: true,
    attributes: {},
  };
  const user = {
    id: 1,
    name: 'Demo',
    email: 'demo@example.com',
    administrator: Boolean(process.env.DEMO_ADMIN),
    attributes: {},
  };
  // The demo starts signed out so the public pages can be reviewed.
  // Set DEMO_SIGNED_IN=1 to start inside the application.
  let signedIn = Boolean(process.env.DEMO_SIGNED_IN);
  const readBody = (request) =>
    new Promise((resolve) => {
      let body = '';
      request.on('data', (chunk) => {
        body += chunk;
      });
      request.on('end', () => resolve(body));
    });
  server.middlewares.use((request, response, next) => {
    const url = new URL(request.url, 'http://localhost');
    if (!url.pathname.startsWith('/api/')) return next();
    response.setHeader('Cache-Control', 'no-store');
    response.setHeader('Content-Type', 'text/plain; charset=utf-8');
    if (url.pathname === '/api/session' && request.method === 'POST') {
      signedIn = true;
      response.setHeader('Content-Type', 'application/json');
      response.end(JSON.stringify(user));
      return;
    }
    if (url.pathname === '/api/session' && request.method === 'DELETE') {
      signedIn = false;
      response.writeHead(204).end();
      return;
    }
    if (url.pathname === '/api/users' && request.method === 'POST') {
      readBody(request).then((body) => {
        const { password, ...registration } = JSON.parse(body || '{}');
        console.log('[demo] registration', password ? '(password hidden)' : '', registration);
        response.setHeader('Content-Type', 'application/json');
        response.end(JSON.stringify({ ...user, ...registration, password: undefined }));
      });
      return;
    }
    if (/^\/api\/users\/\d+$/.test(url.pathname) && request.method === 'PUT') {
      response.setHeader('Content-Type', 'application/json');
      response.end(JSON.stringify(user));
      return;
    }
    if (url.pathname === '/api/password/reset' && request.method === 'POST') {
      response.writeHead(204).end();
      return;
    }
    if (request.method !== 'GET') {
      response.writeHead(403).end('This demo is read-only.');
      return;
    }
    fleet.advance();
    let data;
    switch (url.pathname) {
      case '/api/server':
        data = settings;
        break;
      case '/api/session':
        if (!signedIn) {
          response.writeHead(404).end('Not signed in.');
          return;
        }
        data = user;
        break;
      case '/api/devices':
        data = fleet.devices;
        break;
      case '/api/positions':
        data = fleet.query(url.searchParams);
        break;
      case '/api/geofences':
        data = geofences;
        break;
      case '/api/notifications/types':
        data = eventTypes.map((type) => ({ type }));
        break;
      case '/api/reports/route':
      case '/api/reports/combined':
      case '/api/reports/trips':
      case '/api/reports/stops':
      case '/api/reports/summary':
      case '/api/reports/events':
      case '/api/reports/geofences':
        data = report(fleet, url.pathname.split('/').at(-1), url.searchParams);
        break;
      case '/api/groups':
      case '/api/drivers':
      case '/api/maintenance':
      case '/api/calendars':
        data = [];
        break;
      default:
        if (/^\/api\/events\/\d+$/.test(url.pathname)) {
          const id = Number(url.pathname.split('/').at(-1));
          const type = eventTypes[id % 10];
          const [position] = fleet.query(new URLSearchParams({ id: Math.floor(id / 10) }));
          if (position && type) {
            data = sampleEvent(position, type);
            break;
          }
        }
        response.writeHead(404).end('Unavailable in this demo.');
        return;
    }
    response.setHeader('Content-Type', 'application/json');
    response.end(JSON.stringify(data));
  });
  server.httpServer.on('upgrade', (request, socket, head) => {
    if (new URL(request.url, 'http://localhost').pathname === '/api/socket') {
      sockets.handleUpgrade(request, socket, head, (client) => {
        fleet.advance();
        client.send(JSON.stringify({ devices: fleet.devices, positions: fleet.positions }));
      });
    }
  });
  const timer = setInterval(() => {
    if (sockets.clients.size === 0) return;
    fleet.advance();
    const message = JSON.stringify({ devices: fleet.devices, positions: fleet.positions });
    sockets.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) client.send(message);
    });
  }, 5000);
  server.httpServer.on('close', () => {
    clearInterval(timer);
    sockets.clients.forEach((client) => client.terminate());
    sockets.close();
  });
};
