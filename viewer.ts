/// <reference types="@types/forge-viewer" />

Autodesk.Viewing.Initializer({ env: 'AutodeskProduction', getAccessToken }, () => {
  const container = document.getElementById('preview')!;
  const viewer = new Autodesk.Viewing.GuiViewer3D(container);
  viewer.start();
  setupModelSelection(viewer);
});

async function getAccessToken(callback: (token: string, expiresIn: number) => void) {
  try {
    const resp = await fetch('/api/token');
    if (!resp.ok) {
      throw new Error(await resp.text());
    }
    const { access_token, expires_in } = await resp.json();
    callback(access_token, expires_in);
  } catch (err) {
    alert('Could not obtain access token. See the console for more details.');
    console.error(err);
  }
}

async function setupModelSelection(viewer: Autodesk.Viewing.GuiViewer3D) {
  const dropdown = document.getElementById('models') as HTMLSelectElement;
  dropdown.innerHTML = '';
  try {
    const resp = await fetch('/api/models');
    if (!resp.ok) {
      throw new Error(await resp.text());
    }
    const models = await resp.json();
    dropdown.innerHTML = models
      .map((model: any) => `<option value=${model.urn}>${model.name}</option>`)
      .join('\n');
    dropdown.onchange = () => Autodesk.Viewing.Document.load(
      `urn:${dropdown.value}`,
      (doc: Autodesk.Viewing.Document) => viewer.loadDocumentNode(doc, doc.getRoot().getDefaultGeometry()),
      (code: number, message: string, errors: any[]) => console.error(code, message, errors)
    );
    dropdown.onchange();
  } catch (err) {
    alert('Could not list models. See the console for more details.');
    console.error(err);
  }
}
