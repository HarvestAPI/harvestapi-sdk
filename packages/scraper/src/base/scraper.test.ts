import http from 'http';
import type { AddressInfo } from 'net';
import { BaseScraper, getRequestTimeoutMs } from './scraper';

const MINUTE = 60 * 1000;

describe('getRequestTimeoutMs', () => {
  it('is 5 minutes by default: the API answers every request within that time', () => {
    expect(getRequestTimeoutMs(undefined)).toBe(5 * MINUTE);
    expect(getRequestTimeoutMs(0)).toBe(5 * MINUTE);
  });

  it('is what the caller set', () => {
    expect(getRequestTimeoutMs(5000)).toBe(5000);
  });
});

describe('BaseScraper.fetchApi', () => {
  let server: http.Server;
  let baseUrl: string;
  const logged: any[][] = [];
  const logger = { log: () => undefined, error: (...args: any[]) => void logged.push(args) };

  beforeAll(async () => {
    server = http.createServer((req, res) => {
      if (req.url?.startsWith('/answers')) {
        res.writeHead(200, { 'content-type': 'application/json' });
        res.end(JSON.stringify({ status: 200, element: { id: 'x' } }));
      } else if (req.url?.startsWith('/slow')) {
        // The API's keep-alive: headers, then a space every now and then, then the answer.
        res.writeHead(200, { 'content-type': 'application/json' });
        const interval = setInterval(() => res.write(' '), 20);
        setTimeout(() => {
          clearInterval(interval);
          res.end(JSON.stringify({ status: 200, element: { id: 'slow' } }));
        }, 150);
      } else if (req.url?.startsWith('/never-ends')) {
        // The request of 2026-12-02: whitespace for as long as the client stays.
        res.writeHead(200, { 'content-type': 'application/json' });
        const interval = setInterval(() => res.write(' '), 20);
        res.on('close', () => clearInterval(interval));
      }
      // '/silent': not a byte.
    });
    await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
    baseUrl = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  });

  afterAll(async () => {
    server.closeAllConnections();
    await new Promise((resolve) => server.close(resolve));
  });

  beforeEach(() => {
    logged.length = 0;
  });

  const scraper = (requestTimeoutMs?: number) =>
    new BaseScraper({ apiKey: 'key', baseUrl, logger, requestTimeoutMs });

  it('returns an answer, also one that came after whitespace', async () => {
    expect(await scraper(2000).fetchApi({ path: 'answers' })).toEqual({
      status: 200,
      element: { id: 'x' },
    });
    expect(await scraper(2000).fetchApi({ path: 'slow' })).toEqual({
      status: 200,
      element: { id: 'slow' },
    });
    expect(logged).toEqual([]);
  });

  it('gives up on a response that never ends, although its headers and whitespace arrive', async () => {
    const startedAt = Date.now();
    const result = await scraper(300).fetchApi({ path: 'never-ends', params: { page: 2 } });

    expect(result).toEqual({ error: 'Request timed out after 0 seconds', status: 504 });
    expect(Date.now() - startedAt).toBeGreaterThanOrEqual(280);
    expect(Date.now() - startedAt).toBeLessThan(2000);
    expect(logged).toEqual([['Request timed out after 0 seconds:', '/never-ends?page=2']]);
  });

  it('gives up on a request that gets no response at all', async () => {
    const result = await scraper(1200).fetchApi({ path: 'silent' });
    expect(result).toEqual({ error: 'Request timed out after 1 seconds', status: 504 });
  });
});
