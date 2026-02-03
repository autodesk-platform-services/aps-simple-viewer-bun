# APS Simple Viewer (Bun Edition)

A simplified, modern port of the [Autodesk Platform Services Simple Viewer](https://github.com/autodesk-platform-services/aps-simple-viewer-nodejs) to run with [Bun](https://bun.sh).

## Features

- **Blazing Fast**: Built with Bun for instant startup and hot module reloading
- **Modern TypeScript**: Full type safety throughout the codebase
- **Zero Config**: No webpack, no build tools - Bun handles everything
- **Native APIs**: Uses Bun's native APIs instead of heavy Express middleware
- **HTML Imports**: Direct HTML imports with automatic bundling for frontend code

## Prerequisites

- [Bun](https://bun.sh) v1.0 or higher
- Autodesk Platform Services account
- Existing APS app with designs in an OSS bucket

## Getting Started

### 1. Install Dependencies

```bash
bun install
```

### 2. Configure Environment Variables

Copy the example environment file and add your APS credentials:

```bash
cp .env.example .env
```

Edit `.env` and add your credentials:

```env
APS_CLIENT_ID=your_client_id_here
APS_CLIENT_SECRET=your_client_secret_here
APS_BUCKET=my-custom-bucket-name
```

Get your credentials at [Autodesk Platform Services](https://aps.autodesk.com/myapps).

> [!TIP]
> If you don't have an OSS bucket with designs ready, you can prepare it using our [VSCode extension](https://marketplace.visualstudio.com/items?itemName=petrbroz.vscode-forge-tools).

### 3. Run the Application

```bash
bun start
```

The application will be available at `http://localhost:8080`.

## License

MIT

## Resources

- [Bun Documentation](https://bun.sh/docs)
- [APS Documentation](https://aps.autodesk.com/developer/documentation)
- [Original Node.js Version](https://github.com/autodesk-platform-services/aps-simple-viewer-nodejs)
