// Import with `import * as Sentry from "@sentry/node"` if you are using ESM
import * as Sentry from "@sentry/node"
import  {nodeProfilingIntegration} from "@sentry/profiling-node";
Sentry.init({
  dsn: "https://a6ec5170bb0b466ae9e64c8300f63723@o4510844216737792.ingest.us.sentry.io/4510844222111744",
  // Setting this option to true will send default PII data to Sentry.
  // For example, automatic IP address collection on events
  integrations: [
    nodeProfilingIntegration(),
    Sentry.mongooseIntegration()
  ],
//   tracesSampleRate: 1.0,
});
Sentry.profiler.startProfiler();
Sentry.startSpan({
    name: "My First Transaction",
}, () => {

});
Sentry.profiler.stopProfiler();