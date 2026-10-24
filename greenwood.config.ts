import { greenwoodPluginAdapterCloudflare } from '@greenwood/plugin-adapter-cloudflare';
import { greenwoodPluginRendererLit } from '@greenwood/plugin-renderer-lit';

export default {
  isolation: true,
  plugins: [
    greenwoodPluginRendererLit(),
    greenwoodPluginAdapterCloudflare(),
  ],
};
