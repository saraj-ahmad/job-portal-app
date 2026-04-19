// Import with `import * as Sentry from "@sentry/node"` if you are using ESM
import * as Sentry from "@sentry/node"
import {nodeProfilingIntegration} from "@sentry/profiling-node"

Sentry.init({
  dsn: "https://1d70cac52da68704e15b39795dcc777e@o4511163141652480.ingest.us.sentry.io/4511163167997952",
  // Setting this option to true will send default PII data to Sentry.
  // For example, automatic IP address collection on events
  Integration:[
    nodeProfilingIntegration(),
     Sentry.mongooseIntegration()
  ],
  //tracesSampleRate: 1.0,
});

  Sentry.profiler.startProfiler();

  Sentry.startSpan({
    name:"my first trancation",
  },() => {
  });

  Sentry.profiler.stopProfiler();
