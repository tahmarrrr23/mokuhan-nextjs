import type { NextConfig } from "next";

const config: NextConfig = {
    "devIndicators": false,
    "agentRules": false,
    "experimental": {
        "agentFeedback": false,
        "agentUpgrade": false
    }
};

export default config;
