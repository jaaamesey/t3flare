// The CLI agents the Workspace image carries (step 4a, plan §6): fixed versions, changed only by a commit and a
// deploy (ADR-0024: install and update are refused). The Dockerfile's ARGs equal these (apps/environment/test/cliManifest.test.ts), and each
// pinned version satisfies t3's compatibility manifest at the pin (apps/environment/test/cliManifest.test.ts): a nightly
// that raises a minimum fails with "bump the CLI in clis.ts".
export const CLIS = {
  codex: {
    version: "0.167.2",
    /** The release tarball `codex-x86_64-unknown-linux-musl.tar.gz` of `rust-v<version>`. */
    sha256: "8246e846c550ea21197fcc4067bc270dca895e94ea42ed6a282e6f4e0125b15f",
    /** `codex-aarch64-unknown-linux-musl.tar.gz`: only test:docker's image on an arm64 host (the Workspace image is amd64). */
    sha256Arm64: "ed81fa2c7d209689af061b6f305ed554218de92a1c2c4019142b28f66fa64add",
  },
  pi: {
    version: "1.5.2",
    /** npm's package, locked with its dependencies in image/cli/package-lock.json. */
    package: "@earendil-works/pi-coding-agent",
  },
  /** Step 4b: Claude Code over ACP. `version` is Claude Code's (the `claude` the SDK's platform package holds). */
  claude: {
    version: "2.1.355",
    /** npm's package, locked with its dependencies in image/claude/package-lock.json. */
    package: "@agentclientprotocol/claude-agent-acp",
    packageVersion: "0.119.2",
    sdkVersion: "0.3.355",
  },
  /** Step 4b: OpenCode over ACP. */
  opencode: {
    version: "2.6.7",
    /** The release tarball `opencode-linux-x64.tar.gz` of `v<version>` (anomalyco/opencode). */
    sha256: "528ca8f31e1260ac12e3a1898227637fec5254fd0286f0b56dbe740b8ba87217",
    /** `opencode-linux-arm64.tar.gz`: only test:docker's image on an arm64 host (SPI-1151's skills probe). */
    sha256Arm64: "0dfa90d9c80b232d017b6d14432306e47ed491eb9e99efdf2a8c2b4e261ee184",
  },
  /** SPI-1460 (ADR-0051): Google Antigravity CLI (`agy`) over ACP. */
  antigravity: {
    version: "1.6.2",
    /** The build id in Google's release bucket path (`<version>-<build>/linux-x64/cli_linux_x64.tar.gz`). */
    build: "5702762789470208",
    /** SHA-512 of `linux-x64/cli_linux_x64.tar.gz` (from Google's `manifests/linux_amd64.json`). */
    sha512:
      "97ce6d696c04f8cc871a92097c043e0f9d092298963a7ec2af8d9b5f72d83dc2b62ebb067fbf2ab8d4d06bbabb91408504dbfd24f93f557fd39d40088cdae971",
    /** SHA-512 of `linux-arm/cli_linux_arm64.tar.gz`: only test:docker's image on an arm64 host (the Workspace image is amd64). */
    sha512Arm64:
      "5c5bdf9015fb5df32726e4e79d87ff19739288135281958f8c79291e2b14421283a454c3933600cc11dc0e4bc905bc62103d09df5b53046604afea968a35d05d",
  },
} as const;
