import { AuthenticationClient, Scopes } from '@aps_sdk/authentication';
import { OssClient } from '@aps_sdk/oss';
import html from './viewer.html';

const { APS_CLIENT_ID, APS_CLIENT_SECRET, APS_BUCKET } = process.env;
if (!APS_CLIENT_ID || !APS_CLIENT_SECRET || !APS_BUCKET) {
  throw new Error('Missing required environment variables: APS_CLIENT_ID, APS_CLIENT_SECRET, APS_BUCKET');
}
const PORT = process.env.PORT ? parseInt(process.env.PORT) : 8080;

async function getAccessToken() {
  const authenticationClient = new AuthenticationClient();
  return await authenticationClient.getTwoLeggedToken(APS_CLIENT_ID!, APS_CLIENT_SECRET!, [Scopes.ViewablesRead, Scopes.DataRead]);
}

async function listModels() {
  const credentials = await getAccessToken();
  const ossClient = new OssClient();
  let resp = await ossClient.getObjects(APS_BUCKET!, { limit: 64, accessToken: credentials.access_token });
  let objects = resp.items || [];

  while (resp.next) {
    const startAt = new URL(resp.next).searchParams.get('startAt')!;
    resp = await ossClient.getObjects(APS_BUCKET!, { limit: 64, startAt, accessToken: credentials.access_token });
    objects = objects.concat(resp.items || []);
  }

  return objects.map(obj => ({
    name: obj.objectKey,
    urn: Buffer.from(obj.objectId!).toString('base64').replace(/=/g, ''),
  }));
}

Bun.serve({
  port: PORT,
  routes: {
    '/': html,
    '/api/token': () => getAccessToken().then(Response.json),
    '/api/models': () => listModels().then(Response.json),
  },
});

console.log(`Server running on http://localhost:${PORT}...`);
