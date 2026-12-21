import type { NextConfig } from "next";
import { readDemoConfig } from "./src/server/demo-config.ts";

readDemoConfig(process.env);

const config: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
};

export default config;
