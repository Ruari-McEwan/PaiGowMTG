/**
 * Online pairing hook — replace the bodies of start() / cancel() with your server.
 *
 * Typical stack:
 * - WebSocket server (Node, Cloudflare Workers, PartyKit, etc.) that holds:
 *   - random queue: FIFO or skill bucket
 *   - direct invites: keyed by full tag "Name#1234"
 * - Client sends { selfTag, mode, opponentTag?, deckBuild } on lock; server pairs and
 *   pushes "match_found" + opponent payload.
 *
 * This file only logs and resolves so the UI works offline until you wire URLs.
 */
const matchmaking = {
  _cancelled: false,

  /**
   * @param {{ mode: 'random' | 'direct', selfTag: string, opponentTag: string | null, deckBuild: unknown }} opts
   */
  start(opts) {
    this._cancelled = false;
    if (opts.mode === "random") {
      console.info("[matchmaking] queue random", opts.selfTag, opts.deckBuild);
    } else {
      console.info("[matchmaking] challenge", opts.selfTag, "→", opts.opponentTag, opts.deckBuild);
    }
    return Promise.resolve();
  },

  cancel() {
    this._cancelled = true;
    console.info("[matchmaking] cancelled");
  }
};
